# SamuelitoRentPro - Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Add Missing Images
Download high-quality car images and save them in the `images/` folder:
- `car-4.jpg` - Audi A8 (silver luxury sedan)
- `car-5.jpg` - Range Rover Sport (black SUV)
- `car-6.jpg` - Tesla Model S (electric sedan)
- `car-7.jpg` - BMW Z4 Roadster (convertible)
- `car-8.jpg` - Lexus LS 500 (premium sedan)
- `about.jpg` - Premium service/team photo

**Recommended sources:**
- https://unsplash.com/s/photos/luxury-car
- https://pexels.com/search/luxury%20car/

### Step 2: Configure Mercado Pago

1. **Get credentials** from https://www.mercadopago.com/developers/panel/credentials

2. **Update frontend** (`script.js` line 96):
```javascript
const mp = new MercadoPago('YOUR_PUBLIC_KEY_HERE', {
```
Replace with: `APP_USR-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`

3. **Update backend** (`backend-example.js` line 16):
```javascript
access_token: 'YOUR_ACCESS_TOKEN_HERE'
```
Replace with your Access Token

### Step 3: Test & Deploy

**Local Testing:**
```bash
# Install backend dependencies
npm install

# Start backend server
npm start

# Open frontend
open index.html
```

**Deploy to Production:**
```bash
# Frontend (Netlify)
netlify deploy --prod

# Backend (Heroku)
heroku create autorent-pro-api
git push heroku main
```

---

## 📝 Important Notes

- ✅ Test mode is enabled by default (checkbox in booking form)
- ✅ In test mode, no actual payment is processed
- ✅ Uncheck test mode for production payments
- ✅ Configure webhook URL in Mercado Pago dashboard: `https://your-domain.com/api/webhook`

---

## 🎨 Customization

**Change colors** in `styles.css`:
```css
:root {
    --primary-blue: #0066FF;
    --gold-accent: #D4AF37;
}
```

**Update prices** in `script.js`:
```javascript
const carPrices = {
    'Mercedes-Benz Clase S': 250,
    // ... update values
};
```

**Change contact info** in `index.html` footer section

---

## 🆘 Troubleshooting

**Images not showing?**
- Check file paths in `index.html`
- Ensure images are in `images/` folder
- Verify file extensions match (.jpg)

**Payment not working?**
- Verify Mercado Pago credentials
- Check backend is running
- Ensure HTTPS in production
- Check browser console for errors

**Dark mode not working?**
- Clear browser cache
- Check localStorage permissions

---

## 📞 Need Help?

- Mercado Pago Docs: https://www.mercadopago.com/developers/es/docs
- Checkout Pro Guide: https://www.mercadopago.com/developers/es/docs/checkout-pro

---

**Ready to launch! 🚀**
