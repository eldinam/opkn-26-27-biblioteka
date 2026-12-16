// Početni podaci za tabelu knjige. Koristi ih samo seed skripta (db/seed.js).
// Aplikacija od V_06 čita knjige iz baze, ne iz ovog niza.
const knjige = [
  { id: 1, naslov: "Na Drini ćuprija", autor: "Ivo Andrić", godina: 1945, zanr: "roman" },
  { id: 2, naslov: "Derviš i smrt", autor: "Meša Selimović", godina: 1966, zanr: "roman" },
  { id: 3, naslov: "Prokleta avlija", autor: "Ivo Andrić", godina: 1954, zanr: "novela" },
  { id: 4, naslov: "Tvrđava", autor: "Meša Selimović", godina: 1970, zanr: "roman" },
  { id: 5, naslov: "Hasanaginica", autor: "narodna", godina: 1774, zanr: "balada" },
];

module.exports = knjige;
