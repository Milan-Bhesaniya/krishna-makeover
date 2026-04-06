export const CONTACT = {
  phones: ['+91 73838 85041'],
  whatsappPhone: '+91 73838 85041',
  instagramUrl: 'https://www.instagram.com/krishna_beauty_salon_1810?igsh=cW4ycGVhMWVmYnl0&utm_source=qr',
  address: '323, Shubh Shanti Residency, Near Madhuvan School, Umra, Mahuva, Surat, Gujarat 394248',
};

export const toTelHref = (phone) => `tel:${String(phone).replace(/\s+/g, '')}`;

export const toWhatsAppHref = (phone, text) => {
  const digits = String(phone).replace(/\D/g, '');
  const message = text ? `?text=${encodeURIComponent(text)}` : '';
  return `https://wa.me/${digits}${message}`;
};

