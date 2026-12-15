/*
  OUR YEAR, WRAPPED — everything you can change lives in this file.

  Numbers marked REAL come from the Muse data package email (Dec 15, 2026).
  Numbers marked SAMPLE are stand-ins until the full package (wrapped-data.md,
  calendar.csv) is in hand. Numbers marked JOKE are made up on purpose.
*/
window.WRAPPED = {
  her: "Anita",               // her name or nickname, as it should appear
  him: "Russell",             // how you sign it
  year: 2026,

  // Light privacy: a passcode screen before anything shows.
  // Set to "" to turn it off. This keeps out casual visitors only;
  // anyone who reads the site's files can find it.
  passcode: "1225",
  passcodeHint: "Hint: the day we open presents (MMDD)",

  // ---- The facts --------------------------------------------------------
  daysTogether: 108,          // REAL: days together in 2026 (Muse, from messages)
  daysInYearSoFar: 348,       // Jan 1 to Dec 14, 2026
  firstDay: "December 18, 2025", // REAL: first day on the Muse calendar
  sleepovers: 71,             // REAL: about 71 nights incl. possible ones (a floor)
  photoDays: 22,              // REAL: verified photo days
  photos: 117,                // REAL: photos found (library stops Oct 26, so a floor)
  cdSongs: 16,                // REAL: songs on the Christmas CD

  // Per-month days together. SAMPLE until calendar.csv arrives (sums to 108).
  months: [5, 6, 8, 7, 9, 8, 10, 9, 11, 12, 11, 12],

  // ---- Assumptions behind the "calculated" stats -------------------------
  hoursPerDay: 8,             // average hours together on a day we hung out
  hugsPerDay: 14,
  mealsPerDay: 2,
  cookShare: 0.35,            // share of days we cooked something together
  hungryPerDay: 9,            // times someone said "I'm hungry"
  kisses: 3141592,            // JOKE: we rounded down

  // ---- Words -------------------------------------------------------------
  topFive: {                  // SAMPLE: swap in your real inside jokes
    title: "Things we said the most",
    items: [
      "“What do you want to eat?”",
      "“I don't know, you pick.”",
      "“Okay one more episode.”",
      "“Are you awake?”",
      "“I miss you” (5 minutes after leaving)",
    ],
  },
  personality: {              // SAMPLE
    name: "The Snack Bandits",
    blurb: "You two treat every outing as a food tour, run on inside jokes, and never once agreed on where to eat on the first try.",
  },
  songs: [                    // SAMPLE titles for the Christmas CD slide
    "Track 1", "Track 2", "Track 3", "Track 4", "Track 5",
  ],
  closing: "Every one of these numbers is my favorite number. Merry Christmas. I love you.",

  // ---- Photos -------------------------------------------------------------
  // Put image files in the photos/ folder and list them here.
  // Any missing file shows a soft gradient block instead.
  gallery: [
    { src: "photos/01.jpg", caption: "Where it started" },
    { src: "photos/02.jpg", caption: "Spring" },
    { src: "photos/03.jpg", caption: "Summer" },
    { src: "photos/04.jpg", caption: "That one trip" },
    { src: "photos/05.jpg", caption: "Fall" },
    { src: "photos/06.jpg", caption: "Us, lately" },
  ],

  // Photos scattered in the background of every slide. Add as many as you
  // like; each slide shows a different handful. Missing files show as soft
  // colored blocks.
  collage: Array.from({ length: 24 }, (_, i) => `photos/c${String(i + 1).padStart(2, "0")}.jpg`),

  // ---- Music --------------------------------------------------------------
  // Put MP3 files in the music/ folder and list them here; they play in order
  // and loop. Leave the list empty to use the built-in music-box tune.
  music: [
    // { src: "music/song1.mp3", title: "Song name" },
  ],

  slideSeconds: 7,
};
