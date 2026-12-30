// Početni podaci za tabelu knjige. Koristi ih samo seed skripta (db/seed.js).
// autor_id je id autora iz data/autori.js. null znači da autor nije poznat (narodna djela).
const knjige = [
  { naslov: "Na Drini ćuprija", autor_id: 1, godina: 1945, zanr: "roman" },
  { naslov: "Derviš i smrt", autor_id: 2, godina: 1966, zanr: "roman" },
  { naslov: "Prokleta avlija", autor_id: 1, godina: 1954, zanr: "novela" },
  { naslov: "Tvrđava", autor_id: 2, godina: 1970, zanr: "roman" },
  { naslov: "Hasanaginica", autor_id: null, godina: 1774, zanr: "balada" },
  { naslov: "Kameni spavač", autor_id: 3, godina: 1966, zanr: "poezija" },
  { naslov: "Travnička hronika", autor_id: 1, godina: 1945, zanr: "roman" },
  { naslov: "Modra rijeka", autor_id: 3, godina: 1971, zanr: "poezija" },
];

module.exports = knjige;
