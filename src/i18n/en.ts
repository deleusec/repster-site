import type { Copy } from './fr';

export const en: Copy = {
  lang: 'en',
  title: 'Repster, the workout log that does the counting',
  description: 'Your sets, your rest and your progress, all in one app. Free.',
  webApp: 'Open the web app',
  webAppShort: 'Web app',
  soon: 'Coming soon to',
  available: 'Download on',
  hero: { title: ['You lift.', 'Repster counts.'], text: 'Your sets, your rest and your progress, all\u00a0in\u00a0one\u00a0app.', image: 'A bench press workout under way in Repster: two sets checked off at 82.5 kg, the third ready to go.' },
  workouts: {
    title: ['Your workout is ready', 'before you are.'],
    text: 'Set it up once. After that, start\u00a0it\u00a0with\u00a0a\u00a0tap.',
    region: 'Sample workouts',
    items: [
      { name: 'Push', emoji: 'push', color: '#F5853F', exercises: ['Bench press', 'Incline dumbbell press', 'Dips', 'Lateral raises'] },
      { name: 'Pull', emoji: 'pull', color: '#F8BD61', exercises: ['Pull-ups', 'Barbell row', 'Seated cable row', 'Dumbbell curl'] },
      { name: 'Legs', emoji: 'legs', color: '#44E480', exercises: ['Squat', 'Romanian deadlift', 'Leg press', 'Leg curl'] },
      { name: 'Upper', emoji: 'upper', color: '#46A2F0', exercises: ['Overhead press', 'Weighted pull-ups', 'Dips', 'Row'] },
      { name: 'Core', emoji: 'core', color: '#EF6F48', exercises: ['Plank', 'Leg raises', 'Pallof press'] },
    ],
  },
  beat: {
    title: ['You always know', 'what to beat.'],
    text: 'Your last performance sits next to every set. All that’s left is to do a little better.',
    last: ['Last time', '8 × 80 kg'],
    today: ['Today', '8 × 82.5 kg'],
    done: 'Set 2 checked off: 8 reps at 82.5 kg, up from 8 reps at 80 kg last time.',
    current: 'Set 3 under way: 8 reps at 82.5 kg, up from 7 reps at 80 kg last time.',
  },
  rest: { title: ['Your rest', 'counts too.'], text: 'The timer starts as soon as you check off a set. At zero it keeps going, so you can see how far over you are.' },
  progress: {
    title: 'You see what’s\u00a0improving.',
    text: 'Weight, volume, records: Repster does the math after every workout.',
    chart: 'Example: squat weight goes from 85 to 107.5 kg in ten weeks.',
    record: 'on squat, your new record',
    start: 'ten weeks ago',
    steps: [85, 87.5, 90, 90, 92.5, 95, 97.5, 100, 102.5, 107.5],
  },
  streak: {
    title: 'And you stick with it.',
    text: 'One pink square per workout. You won’t want to skip one.',
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  },
  faq: {
    title: 'Before you start',
    items: [
      ['When is the app coming to my phone?', 'The iPhone and Android versions are on their way. In the meantime, the web version already works in your browser.'],
      ['Does it cost anything?', 'No, Repster is free.'],
      ['I’m new to lifting. Where do I start?', 'With the starter program, already waiting in the app. You can change it whenever you like.'],
      ['Which languages does it speak?', 'English, French, Spanish, German and Italian.'],
    ],
  },
  end: { title: ['Your next', 'workout counts.'] },
  footer: { by: 'An app by Aëvon', privacy: 'Privacy', terms: 'Terms', contact: 'Contact' },
};
