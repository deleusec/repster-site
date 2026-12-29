export const fr = {
  lang: 'fr',
  title: 'Repster, le carnet de musculation qui compte pour toi',
  description: 'Tes séries, tes temps de repos et tes progrès, dans une seule app. Gratuit, en français.',
  webApp: 'Ouvrir la version web',
  webAppShort: 'Version web',
  soon: 'Bientôt sur',
  available: 'Télécharger sur',
  hero: { title: ['Tu soulèves.', 'Repster compte.'], text: 'Tes séries, tes temps de repos et tes progrès, dans une seule app.', image: 'Une séance de développé couché en cours dans Repster : deux séries validées à 82,5 kg, la troisième prête à cocher.' },
  workouts: {
    title: ['Ta séance est prête', 'avant que tu arrives.'],
    text: 'Tu la prépares une fois. Ensuite, tu\u00a0la\u00a0lances d’un\u00a0geste.',
    region: 'Exemples de séances',
    items: [
      { name: 'Push', emoji: 'push', color: '#F5853F', exercises: ['Développé couché', 'Développé incliné haltères', 'Dips', 'Élévations latérales'] },
      { name: 'Pull', emoji: 'pull', color: '#F8BD61', exercises: ['Tractions', 'Rowing barre', 'Tirage horizontal', 'Curl haltères'] },
      { name: 'Legs', emoji: 'legs', color: '#44E480', exercises: ['Squat', 'Soulevé de terre roumain', 'Presse', 'Leg curl'] },
      { name: 'Upper', emoji: 'upper', color: '#46A2F0', exercises: ['Développé militaire', 'Tractions lestées', 'Dips', 'Rowing'] },
      { name: 'Core', emoji: 'core', color: '#EF6F48', exercises: ['Planche', 'Relevés de jambes', 'Pallof press'] },
    ],
  },
  beat: {
    title: ['Tu sais toujours', 'quoi battre.'],
    text: 'Ta dernière performance s’affiche à côté de chaque série. Tu n’as plus qu’à faire un peu mieux.',
    last: ['La dernière fois', '8 × 80 kg'],
    today: ['Aujourd’hui', '8 × 82,5 kg'],
    done: 'Série 2 validée : 8 reps à 82,5 kg, contre 8 reps à 80 kg la dernière fois.',
    current: 'Série 3 en cours : 8 reps à 82,5 kg, contre 7 reps à 80 kg la dernière fois.',
  },
  rest: { title: ['Le repos aussi,', 'ça se compte.'], text: 'Le chrono part dès que tu valides une série. Arrivé à zéro, il continue : tu vois de combien tu as dépassé.' },
  progress: {
    title: 'Tu vois ce qui progresse.',
    text: 'Charge, volume, records : Repster fait les calculs après chaque séance.',
    chart: 'Exemple : la charge au squat passe de 85 à 107,5 kg en dix semaines.',
    record: 'au squat, ton nouveau record',
    start: 'il y a dix semaines',
    steps: [85, 87.5, 90, 90, 92.5, 95, 97.5, 100, 102.5, 107.5],
  },
  streak: {
    title: 'Et tu tiens dans la durée.',
    text: 'Un carré rose par séance. Tu n’auras plus envie d’en sauter une.',
    months: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  },
  faq: {
    title: 'Avant de te lancer',
    items: [
      ['Quand l’app arrive-t-elle sur mon téléphone\u00a0?', 'Les versions iPhone et Android sont en préparation. En attendant, la version web fonctionne déjà dans ton navigateur.'],
      ['C’est payant\u00a0?', 'Non, Repster est gratuit.'],
      ['Je débute, je commence par quoi\u00a0?', 'Par le programme de départ, déjà prêt dans l’app. Tu pourras le modifier quand tu voudras.'],
      ['Dans quelles langues\u00a0?', 'Français, anglais, espagnol, allemand et italien.'],
    ],
  },
  end: { title: ['Ta prochaine', 'séance compte.'] },
  footer: { by: 'L’app d’Aëvon', privacy: 'Confidentialité', terms: 'Conditions', contact: 'Contact' },
};

export type Copy = typeof fr;
