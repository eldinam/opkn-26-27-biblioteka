// Početni podaci za tabelu autori. Koristi ih samo seed skripta (db/seed.js).
// Redoslijed je bitan: autor_id u data/knjige.js je id iz ovog niza.
const autori = [
  {
    id: 1,
    ime: "Ivo Andrić",
    rodjen: 1892,
    umro: 1975,
    opis: "Pisac romana i pripovijedaka, dobitnik Nobelove nagrade za književnost 1961. godine.",
  },
  {
    id: 2,
    ime: "Meša Selimović",
    rodjen: 1910,
    umro: 1982,
    opis: "Romanopisac, autor „Derviša i smrti“ i „Tvrđave“.",
  },
  {
    id: 3,
    ime: "Mak Dizdar",
    rodjen: 1917,
    umro: 1971,
    opis: "Pjesnik, autor zbirke „Kameni spavač“.",
  },
];

module.exports = autori;
