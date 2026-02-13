export const CONTACT_INFO = {
  phone: '+919876543210',
  whatsappNumber: '+919876543210',
  whatsappMessage: 'Hello! I would like to book furniture installation services in Mumbai. Please provide more details.',
  businessName: 'Roshan Furniture Installation',
  ownerName: 'Roshan Sharma',
  serviceArea: 'Mumbai, India',
};

export const getWhatsAppLink = () => {
  const encodedMessage = encodeURIComponent(CONTACT_INFO.whatsappMessage);
  return `https://wa.me/${CONTACT_INFO.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodedMessage}`;
};

export const getPhoneLink = () => {
  return `tel:${CONTACT_INFO.phone}`;
};
