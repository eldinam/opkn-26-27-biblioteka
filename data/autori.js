// Početni podaci za tabelu autori. Koristi ih samo seed skripta (db/seed.js).
// Ime mora biti isto kao "autor" u data/knjige.js, jer po imenu tražimo knjige autora.
// Prava veza (autor_id) dolazi sa bazom u V_08.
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
