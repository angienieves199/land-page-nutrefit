/**
 * Configuración editable - WhatsApp y datos de contacto
 * Edita estos valores según tu número y mensaje deseado
 */

// ⚠️ EDITA ESTE NÚMERO - Formato: código país + número sin espacios
// Ejemplo Colombia: 573001234567
// Ejemplo Argentina: 5491112345678
// Ejemplo México: 5215512345678
export const whatsappNumber = '573001234567';

// Mensaje prellenado que verá el usuario al abrir WhatsApp
export const whatsappMessage =
  'Hola 💛 Quiero comprar Nutrefit. ¿Me das info de precio, envío y cómo se toma?';

/**
 * Genera el enlace de WhatsApp con mensaje prellenado
 */
export function getWhatsAppLink(): string {
  const encoded = encodeURIComponent(whatsappMessage);
  return `https://wa.me/${whatsappNumber}?text=${encoded}`;
}
