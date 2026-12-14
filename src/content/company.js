export const COMPANY = {
  name: 'Kamdhenu Industries',
  established: '1975',
  establishedStatement: 'Established in 1975',
  contactPerson: 'Aarav Patel',
  phoneDisplay: '+91 70160 38218',
  phoneHref: 'tel:+917016038218',
  whatsappHref: 'https://wa.me/917016038218',
  email: 'contact@kamdhenu.industries',
  emailHref: 'mailto:contact@kamdhenu.industries',
  address:
    'Kamdhenu Khandsari Udhyog, Nr. Gumandev Temple, Rajpipla Rd, Jhagadia, Gujarat 393001',
  locationShort: 'Jhagadia, Gujarat',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.kamdhenu.industries',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Kamdhenu+Khandsari+Udhyog+Nr+Gumandev+Temple+Rajpipla+Rd+Jhagadia+Gujarat+393001',
};

export function buildWhatsAppUrl(message) {
  const text = encodeURIComponent(
    message ||
      'Hello Kamdhenu Industries, I would like to request a quotation.'
  );
  return `${COMPANY.whatsappHref}?text=${text}`;
}
