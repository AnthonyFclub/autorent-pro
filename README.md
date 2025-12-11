# SamuelitoRentPro - Sitio Web de Alquiler de Autos

Sitio web profesional y moderno para alquiler de vehículos de lujo con integración de Mercado Pago.

## 🚀 Características

- ✨ Diseño moderno y profesional con gradientes azul/negro
- 🌙 Modo oscuro opcional con toggle
- 📱 Totalmente responsive (móvil/desktop)
- 🎨 Animaciones suaves y micro-interacciones
- 💳 Integración completa con Mercado Pago Checkout Pro
- 🔒 Cumplimiento PCI - sin campos de tarjeta en el sitio
- 🇪🇸 Contenido 100% en español
- 🚗 Galería de flota con 8 vehículos premium
- 📋 Formulario de reserva con pago de anticipo seguro

## 📁 Estructura del Proyecto

```
autorent-pro/
├── index.html          # Página principal
├── styles.css          # Estilos CSS con sistema de diseño
├── script.js           # JavaScript con integración de Mercado Pago
├── images/             # Imágenes de autos y hero
│   ├── hero-1.jpg
│   ├── hero-2.jpg
│   ├── hero-3.jpg
│   ├── car-1.jpg (Mercedes-Benz Clase S)
│   ├── car-2.jpg (BMW X5)
│   ├── car-3.jpg (Porsche 911)
│   ├── car-4.jpg (Audi A8) - PLACEHOLDER NEEDED
│   ├── car-5.jpg (Range Rover) - PLACEHOLDER NEEDED
│   ├── car-6.jpg (Tesla Model S) - PLACEHOLDER NEEDED
│   ├── car-7.jpg (BMW Z4) - PLACEHOLDER NEEDED
│   ├── car-8.jpg (Lexus LS 500) - PLACEHOLDER NEEDED
│   └── about.jpg - PLACEHOLDER NEEDED
├── backend-example.js  # Ejemplo de backend para Mercado Pago
└── README.md           # Este archivo
```

## 🛠️ Instalación y Configuración

### 1. Configurar Imágenes Faltantes

Necesitas agregar las siguientes imágenes en la carpeta `images/`:

- `car-4.jpg` - Audi A8 (sedán de lujo plateado)
- `car-5.jpg` - Range Rover Sport (SUV negro)
- `car-6.jpg` - Tesla Model S (sedán eléctrico)
- `car-7.jpg` - BMW Z4 Roadster (convertible)
- `car-8.jpg` - Lexus LS 500 (sedán premium)
- `about.jpg` - Imagen de servicio premium/equipo

**Fuentes recomendadas para imágenes:**
- [Unsplash](https://unsplash.com/s/photos/luxury-car)
- [Pexels](https://www.pexels.com/search/luxury%20car/)
- Sitios web oficiales de fabricantes

### 2. Configurar Mercado Pago

#### A. Obtener Credenciales

1. Crea una cuenta en [Mercado Pago Developers](https://www.mercadopago.com/developers)
2. Ve a "Tus integraciones" > "Credenciales"
3. Copia tu **Public Key** (para el frontend)
4. Copia tu **Access Token** (para el backend)

#### B. Actualizar el Frontend

En `script.js`, línea 96, reemplaza:
```javascript
const mp = new MercadoPago('YOUR_PUBLIC_KEY_HERE', {
    locale: 'es-AR'
});
```

Con tu Public Key real:
```javascript
const mp = new MercadoPago('APP_USR-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', {
    locale: 'es-AR'
});
```

#### C. Configurar el Backend

1. Instala las dependencias del backend:
```bash
npm install express mercadopago body-parser cors
```

2. Actualiza `backend-example.js` con tu Access Token

3. Ejecuta el servidor:
```bash
node backend-example.js
```

### 3. Modo de Prueba vs Producción

**Modo de Prueba (Test Mode):**
- Marcado por defecto en el formulario
- No redirige a Mercado Pago
- Muestra modal de éxito directamente
- Útil para desarrollo

**Modo de Producción:**
- Desmarca "Modo de Prueba"
- Redirige a Mercado Pago Checkout
- Procesa pagos reales
- Requiere backend funcionando

## 🚀 Despliegue

### Opción 1: Netlify (Recomendado para Frontend)

1. Instala Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Despliega:
```bash
netlify deploy --prod
```

### Opción 2: Vercel

1. Instala Vercel CLI:
```bash
npm install -g vercel
```

2. Despliega:
```bash
vercel --prod
```

### Opción 3: Servidor Tradicional

1. Sube todos los archivos a tu servidor web
2. Asegúrate de que el backend esté corriendo
3. Configura HTTPS (requerido para Mercado Pago)

## 🔧 Backend API

El archivo `backend-example.js` incluye:

- **POST /api/create-preference** - Crea preferencia de pago
- **POST /api/webhook** - Recibe notificaciones de Mercado Pago
- Manejo de errores
- Validación de datos
- CORS configurado

### Endpoints Importantes

#### Crear Preferencia
```
POST /api/create-preference
Content-Type: application/json

{
  "items": [...],
  "payer": {...},
  "back_urls": {...},
  "notification_url": "https://tu-dominio.com/api/webhook"
}
```

#### Webhook (IPN)
```
POST /api/webhook
Content-Type: application/json

Mercado Pago enviará notificaciones aquí cuando el estado del pago cambie.
```

## 💡 Características de Pago

- **Anticipo del 50%** - Configurable en el formulario
- **Monto mínimo:** $100 USD
- **Moneda:** USD (configurable)
- **Métodos aceptados:**
  - Tarjetas de crédito
  - Tarjetas de débito
  - Transferencia bancaria

## 🎨 Personalización

### Colores

Edita las variables CSS en `styles.css`:

```css
:root {
    --primary-blue: #0066FF;
    --gold-accent: #D4AF37;
    --primary-dark: #1a1a1a;
    /* ... más colores */
}
```

### Contenido

- **Logo:** Edita el SVG en `index.html` (línea 18)
- **Información de contacto:** Actualiza el footer
- **Precios:** Modifica el objeto `carPrices` en `script.js`
- **Modelos de autos:** Actualiza la sección de flota en `index.html`

## 📱 Responsive Breakpoints

- **Desktop:** > 968px
- **Tablet:** 768px - 968px
- **Mobile:** < 768px
- **Small Mobile:** < 480px

## 🔒 Seguridad

- ✅ No se almacenan datos de tarjetas en el sitio
- ✅ Todo el procesamiento de pagos es a través de Mercado Pago
- ✅ Cumplimiento PCI DSS
- ✅ HTTPS requerido en producción
- ✅ Validación de formularios
- ✅ Protección contra XSS

## 📞 Soporte

Para configurar Mercado Pago:
- [Documentación oficial](https://www.mercadopago.com/developers/es/docs)
- [Guía de integración](https://www.mercadopago.com/developers/es/docs/checkout-pro/landing)

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🎯 Próximos Pasos

1. ✅ Agregar imágenes faltantes
2. ✅ Configurar credenciales de Mercado Pago
3. ✅ Configurar backend
4. ✅ Probar en modo test
5. ✅ Desplegar a producción
6. ✅ Configurar dominio personalizado
7. ✅ Configurar webhook URL en Mercado Pago

---

**Desarrollado con ❤️ para SamuelitoRentPro**
