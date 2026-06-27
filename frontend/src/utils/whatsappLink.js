export const generateWhatsAppLink = (phoneNumber, message) => {
  const url = new URL(`https://wa.me/${phoneNumber}`);
  url.searchParams.set('text', message);
  return url.toString();
};
