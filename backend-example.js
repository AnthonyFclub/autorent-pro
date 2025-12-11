// Backend Example for SamuelitoRentPro - Mercado Pago Integration
// This is a Node.js/Express server example

const express = require('express');
const mercadopago = require('mercadopago');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Configure Mercado Pago
// IMPORTANT: Replace with your actual Access Token
mercadopago.configure({
    access_token: 'YOUR_ACCESS_TOKEN_HERE'
});

// Create Payment Preference
app.post('/api/create-preference', async (req, res) => {
    try {
        const { items, payer, back_urls, metadata } = req.body;

        // Validate required fields
        if (!items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                error: 'Items are required'
            });
        }

        // Create preference object
        const preference = {
            items: items.map(item => ({
                title: item.title,
                description: item.description || '',
                quantity: parseInt(item.quantity) || 1,
                unit_price: parseFloat(item.unit_price),
                currency_id: item.currency_id || 'USD'
            })),
            payer: {
                name: payer?.name || '',
                email: payer?.email || '',
                phone: {
                    area_code: payer?.phone?.area_code || '',
                    number: payer?.phone?.number || ''
                }
            },
            back_urls: {
                success: back_urls?.success || `${req.protocol}://${req.get('host')}/?status=approved`,
                failure: back_urls?.failure || `${req.protocol}://${req.get('host')}/?status=failure`,
                pending: back_urls?.pending || `${req.protocol}://${req.get('host')}/?status=pending`
            },
            auto_return: 'approved',
            notification_url: back_urls?.notification_url || `${req.protocol}://${req.get('host')}/api/webhook`,
            statement_descriptor: 'AUTORENT PRO',
            external_reference: `RENT-${Date.now()}`,
            metadata: metadata || {}
        };

        // Create preference in Mercado Pago
        const response = await mercadopago.preferences.create(preference);

        console.log('Preference created:', response.body.id);

        // Return preference data
        res.json({
            id: response.body.id,
            init_point: response.body.init_point,
            sandbox_init_point: response.body.sandbox_init_point
        });

    } catch (error) {
        console.error('Error creating preference:', error);
        res.status(500).json({
            error: 'Error creating payment preference',
            details: error.message
        });
    }
});

// Webhook endpoint for payment notifications (IPN)
app.post('/api/webhook', async (req, res) => {
    try {
        const { type, data } = req.body;

        console.log('Webhook received:', { type, data });

        // Respond immediately to Mercado Pago
        res.status(200).send('OK');

        // Process the notification asynchronously
        if (type === 'payment') {
            const paymentId = data.id;

            // Get payment details
            const payment = await mercadopago.payment.findById(paymentId);

            console.log('Payment details:', {
                id: payment.body.id,
                status: payment.body.status,
                status_detail: payment.body.status_detail,
                transaction_amount: payment.body.transaction_amount,
                payer_email: payment.body.payer.email,
                metadata: payment.body.metadata
            });

            // Handle different payment statuses
            switch (payment.body.status) {
                case 'approved':
                    // Payment approved - send confirmation email, update database, etc.
                    await handleApprovedPayment(payment.body);
                    break;

                case 'pending':
                    // Payment pending - notify customer
                    await handlePendingPayment(payment.body);
                    break;

                case 'rejected':
                    // Payment rejected - notify customer
                    await handleRejectedPayment(payment.body);
                    break;

                case 'refunded':
                    // Payment refunded - update records
                    await handleRefundedPayment(payment.body);
                    break;

                default:
                    console.log('Unknown payment status:', payment.body.status);
            }
        }

    } catch (error) {
        console.error('Error processing webhook:', error);
        // Still return 200 to prevent Mercado Pago from retrying
        res.status(200).send('OK');
    }
});

// Payment status handlers
async function handleApprovedPayment(payment) {
    console.log('Processing approved payment:', payment.id);

    // TODO: Implement your business logic here:
    // 1. Update database with payment confirmation
    // 2. Send confirmation email to customer
    // 3. Send notification to admin
    // 4. Update booking status
    // 5. Generate invoice

    const customerData = payment.metadata;
    console.log('Customer data:', customerData);

    // Example: Send email (you'll need to implement this)
    // await sendConfirmationEmail(payment.payer.email, customerData);
}

async function handlePendingPayment(payment) {
    console.log('Processing pending payment:', payment.id);

    // TODO: Notify customer that payment is pending
    // await sendPendingEmail(payment.payer.email);
}

async function handleRejectedPayment(payment) {
    console.log('Processing rejected payment:', payment.id);

    // TODO: Notify customer that payment was rejected
    // await sendRejectionEmail(payment.payer.email, payment.status_detail);
}

async function handleRefundedPayment(payment) {
    console.log('Processing refunded payment:', payment.id);

    // TODO: Update records and notify customer
    // await sendRefundEmail(payment.payer.email);
}

// Get payment details (optional endpoint for checking payment status)
app.get('/api/payment/:id', async (req, res) => {
    try {
        const paymentId = req.params.id;
        const payment = await mercadopago.payment.findById(paymentId);

        res.json({
            id: payment.body.id,
            status: payment.body.status,
            status_detail: payment.body.status_detail,
            transaction_amount: payment.body.transaction_amount,
            date_created: payment.body.date_created,
            date_approved: payment.body.date_approved
        });
    } catch (error) {
        console.error('Error getting payment:', error);
        res.status(500).json({
            error: 'Error getting payment details',
            details: error.message
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString()
    });
});

// Serve static files (for production)
app.use(express.static('public'));

// Start server
app.listen(PORT, () => {
    console.log(`🚀 SamuelitoRentPro Backend running on port ${PORT}`);
    console.log(`📝 Webhook URL: http://localhost:${PORT}/api/webhook`);
    console.log(`⚠️  Remember to configure your Mercado Pago Access Token!`);
});

// Export for testing
module.exports = app;

/*
 * INSTALLATION INSTRUCTIONS:
 * 
 * 1. Install dependencies:
 *    npm install express mercadopago body-parser cors
 * 
 * 2. Set your Mercado Pago Access Token:
 *    Replace 'YOUR_ACCESS_TOKEN_HERE' with your actual token
 * 
 * 3. Run the server:
 *    node backend-example.js
 * 
 * 4. For production, use a process manager:
 *    npm install -g pm2
 *    pm2 start backend-example.js --name autorent-backend
 * 
 * 5. Configure webhook URL in Mercado Pago dashboard:
 *    https://your-domain.com/api/webhook
 * 
 * ENVIRONMENT VARIABLES (recommended):
 * 
 * Create a .env file:
 * PORT=3000
 * MP_ACCESS_TOKEN=your_access_token_here
 * NODE_ENV=production
 * 
 * Then use:
 * require('dotenv').config();
 * const accessToken = process.env.MP_ACCESS_TOKEN;
 */
