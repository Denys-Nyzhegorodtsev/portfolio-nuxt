/** Contacts and social links, shared by the contact section and the footer. */
export const EMAIL = 'denys.nyzhehorodtsev@gmail.com';

/** Inner SVG of the e-mail icon (24×24, stroke). */
export const EMAIL_ICON = '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>';

export const LINKS = [
  {
    label: 'Telegram',
    handle: '@shtrobnik',
    href: 'https://t.me/shtrobnik',
    icon: '<path d="M21 4 3 11l6 2 2 6 3-4 5 4z"/>',
  },
  {
    label: 'LinkedIn',
    handle: 'in/denys-nyzhehorodtsev',
    href: 'https://linkedin.com/in/denys-nyzhehorodtsev',
    icon: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
  },
  {
    label: 'GitHub',
    handle: 'shtobnik',
    href: 'https://github.com/shtobnik',
    icon: '<path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-1-2.5c3 0 6-1.5 6-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6.2 0C6.6 2.3 5.6 2.6 5.6 2.6a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.2 9c0 4.5 3 6 6 6a3 3 0 0 0-1 2.5V21"/>',
  },
] as const;
