/**
 * CENTRAL CONTACT CONFIGURATION
 * Single source of truth for BlueSky Duct Cleaning email & Instagram links.
 * Updating values here propagates across all UI sections, modals, and legal pages.
 */
export const BUSINESS_NAME = 'BlueSky Duct Cleaning';

export const INSTAGRAM_CHAT_URL =
  'https://www.instagram.com/blueskyductcleaning?cplk=MWh5ejBqOXducGZhYg%3D%3D&utm_source=qr';

export const BUSINESS_EMAIL = 'blueskyyductcleaning@gmail.com';

export const SUPPORT_GMAIL_ADDRESS = BUSINESS_EMAIL;

export const BUSINESS_EMAIL_MAILTO = `mailto:${BUSINESS_EMAIL}`;

export function getSupportMailtoHref(subject?: string, body?: string): string {
  const email = BUSINESS_EMAIL.trim();
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${email}${query ? `?${query}` : ''}`;
}
