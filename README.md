# Nutrefit - Landing Page

Landing page moderna y persuasiva para Nutrefit, suplemento natural en cápsulas.

## 🚀 Cómo usar

1. Abre `index.html` en tu navegador (doble clic) o usa un servidor local.
2. **Edita el número de WhatsApp** en `script.js` (línea 12).

### Con Docker (Docker Desktop)

En la carpeta del proyecto ejecuta:

```bash
docker compose up --build
```

Abre **http://localhost:8080** en el navegador. Para detener: `docker compose down`.

## ✏️ Ediciones rápidas para principiantes

### Cambiar número de WhatsApp
Abre `script.js` y modifica la línea:
```javascript
const WHATSAPP_NUMBER = '5491112345678';
```
- **Argentina:** 54 + 9 + código de área + número (ej: 5491112345678)
- **México:** 52 + número con 10 dígitos
- **España:** 34 + número con 9 dígitos

### Cambiar mensaje de WhatsApp
En `script.js`, línea 15:
```javascript
const WHATSAPP_MESSAGE = 'Hola 💚 Quiero empezar con Nutrefit y recibir más información.';
```

### Cambiar colores
En `styles.css`, busca `:root` al inicio. Puedes modificar:
- `--color-primary`: naranja principal
- `--color-primary-dark`: naranja oscuro
- `--color-secondary`: verde secundario

### Agregar imagen del producto
Reemplaza el bloque `hero__product-placeholder` en `index.html` por:
```html
<img src="ruta-a-tu-imagen.jpg" alt="Nutrefit" class="hero__product-img">
```

## 📁 Estructura

- `index.html` - Estructura de la página
- `styles.css` - Estilos y diseño
- `script.js` - Funcionalidad y WhatsApp

## 📱 Responsive

Diseñada mobile first. Funciona en celulares, tablets y desktop.
