import { en } from './en';
import { fr } from './fr';

/** Every language of the site and its address. The first one is the default. vercel.json sends French browsers to /fr. */
export const LANGUAGES = [
  { t: en, path: '/', name: 'English' },
  { t: fr, path: '/fr', name: 'Français' },
];
