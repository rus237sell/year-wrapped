/*
  OUR YEAR, WRAPPED — everything you can change lives in this file.

  Facts come from Muse's write-up (wrapped-data.md + calendar.csv, Dec 15, 2026).
  Numbers marked JOKE or GUESS are made up on purpose.
*/
window.WRAPPED = {
  her: "Anita",
  him: "Russell",
  year: 2026,

  // Light privacy: a passcode screen before anything shows.
  // Set to "" to turn it off. Keeps out casual visitors only.
  passcode: "1225",
  passcodeHint: "Hint: the day we open presents (MMDD)",

  // ---- The facts --------------------------------------------------------
  daysTogether: 108,            // days together in 2026 with message proof
  daysInYearSoFar: 348,         // Jan 1 to Dec 14, 2026
  firstDay: "December 18, 2025",// first photo of us on the calendar
  months: [7, 4, 10, 0, 8, 6, 5, 11, 18, 13, 16, 10], // Dec counts Dec 1-14
  weekdays: { Mon: 13, Tue: 10, Wed: 11, Thu: 18, Fri: 19, Sat: 18, Sun: 19 },
  sleepovers: 71,               // widest honest count, still a floor
  sleepoversProven: 20,
  photos: 117,
  photoDays: 22,
  topPhotoDay: "Crystal Cove, May 23 (19 photos)",
  cdSongs: 16,
  cdMinutes: 60,
  cdArtists: 13,

  // ---- Assumptions behind the calculated stats ---------------------------
  hoursPerDay: 8,               // GUESS: average hours together per day
  hugsPerDay: 14,               // GUESS
  mealsPerDay: 2,               // GUESS
  hungryPerDay: 9,              // GUESS: times someone said "I'm hungry"
  kisses: 4000000,              // JOKE: and counting

  // ---- Words -------------------------------------------------------------
  whoMoves: {
    him: "sent most of the “wanna hang out?” texts",
    her: "sent most of the “omw now” texts this fall",
  },
  penny: "Feedings, drop-offs, tagging along, and her stuff slowly moving between houses.",
  food: "Steak nights, wing night, cookies at yours, and a lot of “what do you want to eat?”",
  adventures: {
    title: "Our top five adventures",
    items: [
      "Camping at Crystal Cove",
      "Universal Studios",
      "Waterfall hikes all August",
      "The Golden Gate and the bay",
      "Beach days in Newport",
    ],
  },
  texts: {
    title: "Texts that started our best days",
    items: [
      "“wanna hang out?”",
      "“head over?”",
      "“i can be over in like ten min”",
      "“On my way! now”",
      "“shlep over?”",
    ],
  },
  personality: {
    name: "The Spontaneous Duo",
    blurb: "Almost nothing was planned. A “wanna hang out?” in the afternoon, an “omw” within the hour, and the night just happened.",
  },
  songs: {
    "Her picks": ["Call on Me", "All the Things She Said", "Ya Soshla S Uma", "Veter s morya dul", "Latch", "Don't You Worry Child", "I Could Be The One", "ALL THE TIME", "Guilty Conscience", "Art Deco"],
    "Our songs": ["Bulletproof", "Blow", "Judas"],
    "My picks": ["Something About Us", "Infinity Repeating", "Don't Speak"],
  },
  next: ["Paris", "Tokyo", "Irvine", "A 5k every weekend", "Minecraft with shaders"],
  closing: "Every one of these numbers is my favorite number. Merry Christmas. I love you.",

  // ---- Photos -------------------------------------------------------------
  // Files go in the photos/ folder. Missing files show as soft colored blocks.
  gallery: [
    { src: "photos/2026-05-23_IMG_8170.jpg", caption: "Crystal Cove" },
    { src: "photos/2026-05-16_IMG_8113.jpg", caption: "Universal" },
    { src: "photos/2026-01-07_IMG_6859.jpg", caption: "Newport" },
    { src: "photos/2026-08-02_IMG_8911.jpg", caption: "Waterfalls" },
    { src: "photos/2026-08-08_IMG_8959.jpg", caption: "The bay" },
    { src: "photos/2026-09-27_IMG_9566.jpg", caption: "Us" },
  ],
  // Photos scattered behind every slide, in date order. Each slide gets six,
  // and a photo only comes back after the rest have had a turn.
  collage: [
    "2025-12-18_IMG_6571.jpg", "2026-01-07_IMG_6847.jpg", "2026-01-07_IMG_6852.jpg",
    "2026-01-07_IMG_6854.jpg", "2026-01-07_IMG_6856.jpg", "2026-01-07_IMG_6859.jpg",
    "2026-01-07_photo-270.jpg", "2026-02-03_IMG_7134.jpg", "2026-02-08_IMG_1996.jpg",
    "2026-03-21_IMG_7589.jpg", "2026-03-21_IMG_7590.jpg", "2026-05-16_IMG_8108.jpg",
    "2026-05-16_IMG_8110.jpg", "2026-05-16_IMG_8113.jpg", "2026-05-16_IMG_8121.jpg",
    "2026-05-16_IMG_8130.jpg", "2026-05-23_IMG_8158.jpg", "2026-05-23_IMG_8168.jpg",
    "2026-05-23_IMG_8170.jpg", "2026-05-23_IMG_8178.jpg", "2026-05-23_IMG_8181.jpg",
    "2026-06-11_IMG_8341.jpg", "2026-06-19_IMG_8385.jpg", "2026-07-03_IMG_8496.jpg",
    "2026-07-05_IMG_8511.jpg", "2026-07-05_IMG_8515.jpg", "2026-07-05_IMG_8520.jpg",
    "2026-08-01_IMG_0014.jpg", "2026-08-01_IMG_8850.jpg", "2026-08-01_IMG_8861.jpg",
    "2026-08-01_IMG_8895.jpg", "2026-08-01_IMG_8896.jpg", "2026-08-02_IMG_8906.jpg",
    "2026-08-02_IMG_8911.jpg", "2026-08-08_IMG_8959.jpg", "2026-08-08_IMG_8961.jpg",
    "2026-08-27_P8270028.jpg", "2026-08-28_P8280045.jpg", "2026-08-29_IMG_9190.jpg",
    "2026-08-29_P8290144.jpg", "2026-08-29_P8290165.jpg", "2026-08-30_P8300023.jpg",
    "2026-08-30_P8300091.jpg", "2026-09-18_P9180023.jpg", "2026-09-19_IMG_9449.jpg",
    "2026-09-19_P9190033.jpg", "2026-09-26_IMG_9507.jpg", "2026-09-26_IMG_9509.jpg",
    "2026-09-27_IMG_9562.jpg", "2026-09-27_IMG_9566.jpg", "2026-09-27_P9270083.jpg",
  ].map(f => "photos/" + f),

  // ---- Music --------------------------------------------------------------
  // MP3s in the music/ folder, listed here, play in order and loop.
  // Leave empty to use the built-in music-box tune.
  music: [
    // { src: "music/song1.mp3", title: "Song name" },
  ],

  // A song for each slide, in slide order, from our Christmas CD.
  // Each plays Apple's 30-second preview, streamed from Apple (nothing is
  // stored here). null keeps the song before it playing. If a preview
  // can't be found, the song before it keeps going, and if none load at
  // all, the music-box tune plays instead.
  slideSongs: [
    /* Hi Anita           */ { title: "Something About Us", artist: "Daft Punk" },
    /* First photo        */ { title: "All the Things She Said", artist: "t.A.T.u." },
    /* Days together      */ { title: "Latch", artist: "Disclosure" },
    /* Biggest month      */ { title: "Call on Me", artist: "Eric Prydz", prefer: "radio" },
    /* Favorite day       */ null,
    /* Minutes together   */ { title: "Veter s morya dul", artist: "Natali", titles: ["Ветер с моря дул"], artists: ["Натали"] },
    /* Who made the move  */ { title: "Blow", artist: "Kesha", artists: ["Ke$ha"] },
    /* Kisses             */ { title: "Judas", artist: "Lady Gaga" },
    /* Hugs               */ { title: "Don't You Worry Child", artist: "Swedish House Mafia" },
    /* Shlep overs        */ { title: "Guilty Conscience", artist: "070 Shake", prefer: "tame impala" },
    /* Penny              */ { title: "Bulletproof", artist: "La Roux" },
    /* Food report        */ { title: "ALL THE TIME", artist: "John Summit", artists: ["The Chainsmokers"] },
    /* Caught on camera   */ { title: "Art Deco", artist: "Lana Del Rey" },
    /* Top adventures     */ { title: "Infinity Repeating", artist: "Daft Punk" },
    /* Top texts          */ { title: "Don't Speak", artist: "No Doubt" },
    /* Our soundtrack     */ { title: "Ya Soshla S Uma", artist: "t.A.T.u.", titles: ["Я сошла с ума"], artists: ["Тату"] },
    /* Couple type        */ null,
    /* Coming up in 2027  */ null,
    /* The end            */ { title: "I Could Be The One", artist: "Avicii", artists: ["Nicky Romero"] },
  ],

  slideSeconds: 7,
};
