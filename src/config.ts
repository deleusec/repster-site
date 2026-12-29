/** Where the web app lives. Becomes https://app.repster-app.com once this site takes over the main domain. */
export const APP_URL = 'https://www.repster-app.com';

/** Store pages. While a link is null, its button is shown as "coming soon" and is not clickable. */
export const STORES: Record<'apple' | 'google', string | null> = { apple: null, google: null };

export const CONTACT = 'mailto:admin@aevon.studio';
