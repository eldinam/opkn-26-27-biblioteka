// Seed: pravi tabele i puni bazu početnim podacima.
// Pokretanje: npm run seed
// Svaki put kreće od nule: stari podaci se brišu.

const fs = require("fs");
const path = require("path");
const slugify = require("slugify");
const db = require("./db");
const knjige = require("../data/knjige");
const autori = require("../data/autori");

// 1. Šema: izvrši sve iz schema.sql (DROP TABLE, CREATE TABLE)
const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf-8");
db.exec(schema);

// 2. Knjige: jedan INSERT po knjizi. Upitnici su mjesta za vrijednosti (parametri).
const upisKnjige = db.prepare(
  "INSERT INTO knjige (naslov, slug, autor, godina, zanr) VALUES (?, ?, ?, ?, ?)"
);

knjige.forEach(function (k) {
  const slug = slugify(k.naslov, { lower: true, strict: true });
  upisKnjige.run(k.naslov, slug, k.autor, k.godina, k.zanr);
});

// 3. Autori
const upisAutora = db.prepare(
  "INSERT INTO autori (ime, rodjen, umro, opis) VALUES (?, ?, ?, ?)"
);

autori.forEach(function (a) {
  upisAutora.run(a.ime, a.rodjen, a.umro, a.opis);
});

console.log("Baza je napravljena. Knjiga: " + knjige.length + ", autora: " + autori.length);
