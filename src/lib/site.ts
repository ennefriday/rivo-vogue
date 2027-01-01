export const WHATSAPP_NUMBER = '2347088835025';
export const PHONE_HREF = `tel:+${WHATSAPP_NUMBER}`;
/** The booking form on the contact page. */
export const BOOKING_HREF = '/contact#whatsapp';

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
