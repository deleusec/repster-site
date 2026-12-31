/** Where the web app lives. The same address is repeated in vercel.json, which forwards the app's old links. */
export const APP_URL = 'https://app.repster-app.com';

/** Store pages. While a link is null, its button is shown as "coming soon" and is not clickable. */
export const STORES: Record<'apple' | 'google', string | null> = { apple: null, google: 'https://play.google.com/store/apps/details?id=com.aevon.repster' };

export const CONTACT = 'mailto:admin@aevon.studio';
