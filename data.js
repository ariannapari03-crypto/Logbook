// Programma di allenamento e piano nutrizionale di partenza (dagli screenshot).
// Tutto è modificabile dall'app; questi valori servono solo al primo avvio.

const DEFAULT_PROGRAM = {
  workouts: [
    {
      id: 'upperp', name: 'Upper P.', minutes: 58,
      exercises: [
        { id: 'upp-1', name: 'Alzate laterali man. in piedi su panca', sets: 2, reps: '9/12', rir: '1-0' },
        { id: 'upp-2', name: 'Iliac Glute Press Back', sets: 2, reps: '8/10', rir: '1-1', note: 'Nota del coach: tocca per modificarla.' },
        { id: 'upp-3', name: 'Dante Single Row', sets: 2, reps: '6/9', rir: '2-1' },
        { id: 'upp-4', name: 'Pushdown 2 corde', sets: 1, reps: '9/12', rir: '1' },
        { id: 'upp-5', name: 'Lat pulldown con barra dritta (larga)', sets: 2, reps: '7/9', rir: '1-1' },
        { id: 'upp-6', name: 'Pulley presa neutra con sbarra larga', sets: 2, reps: '8/10', rir: '1-0' },
        { id: 'upp-7', name: 'Curl seduto manubri bilaterale', sets: 3, reps: '8/12', rir: '2-1-0', js: 'A' },
        { id: 'upp-8', name: 'French manubri inclinata 30', sets: 2, reps: '8/12', rir: '1-1', js: 'A' },
      ],
    },
    {
      id: 'lower', name: 'Lower', minutes: 71,
      exercises: [
        { id: 'low-1', name: 'Hip Thrust machine', sets: 2, reps: '7/10', rir: '1-0' },
        { id: 'low-2', name: 'Leg curl sdraiato', sets: 2, reps: '6/8', rir: '1-1' },
        { id: 'low-3', name: 'B-Stance Single Incline Leg Press', sets: 2, reps: '7/9', rir: '2-1', note: 'Nota del coach: tocca per modificarla.' },
        { id: 'low-4', name: '(Hams) Hyperextension 45', sets: 2, reps: '8/10', rir: '2-1' },
        { id: 'low-5', name: 'Calf raises alla pressa 45', sets: 3, reps: '9/12', rir: '1-0-0' },
        { id: 'low-6', name: 'Leg extension', sets: 2, reps: '8/10', rir: '1-0' },
        { id: 'low-7', name: 'Adductor machine', sets: 2, reps: '7/9', rir: '0', js: 'A' },
        { id: 'low-8', name: 'Crunch machine (LF)', sets: 3, reps: '9/12', rir: '0', js: 'A' },
      ],
    },
    {
      id: 'upper', name: 'Upper', minutes: 53,
      exercises: [
        { id: 'up-1', name: 'Hammer Shoulder Press', sets: 2, reps: '8/10', rir: '1-1', note: 'Nota del coach: tocca per modificarla.' },
        { id: 'up-2', name: 'Curl al cavo con sbarra dritta di schiena', sets: 2, reps: '7/10', rir: '1-1', rest: 120, tut: '3-1-1-0' },
        { id: 'up-3', name: 'Single lat pulldown alla lat machine', sets: 2, reps: '7/9', rir: '2-1' },
        { id: 'up-4', name: 'Katana extension in piedi bilaterale', sets: 2, reps: '8/10', rir: '1-1' },
        { id: 'up-5', name: 'Pec fly', sets: 2, reps: '8/10', rir: '2-1' },
        { id: 'up-6', name: 'Pulley con triangolo/baby handle', sets: 2, reps: '6/8', rir: '2-1' },
        { id: 'up-7', name: 'Hammer curl in piedi con schiena appoggiata', sets: 1, reps: '6/8', rir: '1-1' },
      ],
    },
    {
      id: 'lowerp', name: 'Lower P.', minutes: 70,
      exercises: [
        { id: 'lowp-1', name: 'Abductor machine ROM+ cuscini', sets: 2, reps: '8/10', rir: '1-0' },
        { id: 'lowp-2', name: 'Leg curl seduto', sets: 3, reps: '7/10', rir: '2-1-1' },
        { id: 'lowp-3', name: 'Alzata laterale singola di schiena', sets: 2, reps: '9/12', rir: '1-0' },
        { id: 'lowp-4', name: 'B-stance RDL manubrio controlaterale', sets: 2, reps: '6/8', rir: '2-2' },
        { id: 'lowp-5', name: 'Cross Body Cable Rear Delt Rows', sets: 2, reps: '7/10', rir: '0' },
        { id: 'lowp-6', name: 'Smith Machine Squat', sets: 2, reps: '7/9', rir: '2-1' },
        { id: 'lowp-7', name: 'Calf raises alla pressa orizz.', sets: 2, reps: '7/9', rir: '1-0', js: 'A' },
        { id: 'lowp-8', name: 'Crunch su Swiss Ball alla spalliera', sets: 2, reps: '10/12', rir: '0', js: 'A' },
      ],
    },
  ],
};

const DEFAULT_NUTRITION = {
  // Tipi di giornata con i macro target
  types: [
    { id: 'A-ON', name: 'Giorno A', tag: 'ON', p: 120, c: 198, f: 50, kcal: 1723 },
  ],
  days: {},          // 'YYYY-MM-DD' -> id tipo di giornata
  supplements: [],   // integratori quotidiani { id, name, dose }
  taken: {},         // 'YYYY-MM-DD' -> [id integratori presi]
  extras: [
    { id: 'malto', section: 'INTRA-WORKOUT', name: 'Maltodestrine', color: 'orange', showMacros: true, dose: '', p: null, c: null, f: null },
    { id: 'whey', section: 'AL BISOGNO', name: 'Whey Tsunami', color: 'blue', showMacros: false, dose: '', p: null, c: null, f: null },
  ],
};

const LEVELS = [
  { n: 'I', name: 'Principiante', xp: 0 },
  { n: 'II', name: 'Apprendista', xp: 250 },
  { n: 'III', name: 'Intermedia', xp: 700 },
  { n: 'IV', name: 'Esperta', xp: 1400 },
  { n: 'V', name: 'Virtuosa', xp: 2900 },
  { n: 'VI', name: 'Maestra', xp: 5000 },
  { n: 'VII', name: 'Leggenda', xp: 8000 },
];
