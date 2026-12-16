// Seed: pravi tabele i puni bazu početnim podacima.
// Pokretanje: npm run seed
// Svaki put kreće od nule: stari podaci se brišu.

const fs = require("fs");
const path = require("path");
const db = require("./db");
const knjige = require("../data/knjige");

// 1. Šema: izvrši sve iz schema.sql (DROP TABLE, CREATE TABLE)
const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf-8");
db.exec(schema);

// 2. Podaci: jedan INSERT po knjizi. Upitnici su mjesta za vrijednosti (parametri).
const upis = db.prepare(
  "INSERT INTO knjige (naslov, autor, godina, zanr) VALUES (?, ?, ?, ?)"
);

knjige.forEach(function (k) {
  upis.run(k.naslov, k.autor, k.godina, k.zanr);
});

console.log("Baza je napravljena. Knjiga u bazi: " + knjige.length);
