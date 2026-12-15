// Central configuration for external links and contact details.
// TODO(ZZ-204): Set APP_STORE_LIVE to true and update STORE_CTA_URL once the App Store page is live.
// TODO(ZZ-231): Replace YOUR_FORM_ID with the real Formspree form ID once created.
export const APP_STORE_LIVE = false;
export const APP_STORE_ID = '6502042959';
export const APP_STORE_URL = `https://apps.apple.com/app/focuszone/id${APP_STORE_ID}`;
export const STORE_CTA_URL = APP_STORE_LIVE ? APP_STORE_URL : '/waitlist';
export const WAITLIST_PATH = '/waitlist';
export const CONTACT_EMAIL = 'harveymackie@outlook.com';
export const MAILTO_CONTACT = `mailto:${CONTACT_EMAIL}`;
export const WAITLIST_MAILTO = `mailto:${CONTACT_EMAIL}?subject=FocusZone%20Waitlist`;
export const FORM_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';
