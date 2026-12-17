export function whatsappLink(number, message = 'Hello, I would like to speak to the agency about a property.') {
  if (typeof number !== 'string') return null;
  const digits = number.trim().replace(/[\s().-]/g, '').replace(/^(\+|00)/, '');
  if (!/^[1-9]\d{7,14}$/.test(digits)) return null;
  return 'https://wa.me/' + digits + '?text=' + encodeURIComponent(message);
}
