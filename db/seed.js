// Seed: pravi tabele i puni bazu početnim podacima.
// Pokretanje: npm run seed
// Svaki put kreće od nule: stari podaci se brišu.

const fs = require("fs");
const path = require("path");
const slugify = require("slugify");
const bcrypt = require("bcrypt");
const db = require("./db");
const knjige = require("../data/knjige");
const autori = require("../data/autori");
const korisnici = require("../data/korisnici");

// 1. Šema: izvrši sve iz schema.sql (DROP TABLE, CREATE TABLE)
const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf-8");
db.exec(schema);

// 2. Autori: moraju biti prije knjiga, jer knjiga pokazuje na autora.
// Upitnici su mjesta za vrijednosti (parametri).
const upisAutora = db.prepare(
  "INSERT INTO autori (ime, rodjen, umro, opis) VALUES (?, ?, ?, ?)"
);

autori.forEach(function (a) {
  upisAutora.run(a.ime, a.rodjen, a.umro, a.opis);
});

// 3. Knjige: autor_id pokazuje na autora koji već postoji
const upisKnjige = db.prepare(
  "INSERT INTO knjige (naslov, slug, autor_id, godina, zanr) VALUES (?, ?, ?, ?, ?)"
);

knjige.forEach(function (k) {
  const slug = slugify(k.naslov, { lower: true, strict: true });
  upisKnjige.run(k.naslov, slug, k.autor_id, k.godina, k.zanr);
});

// 4. Korisnici: admin nastaje samo ovdje, jer se kroz registraciju dobije samo uloga clan
const upisKorisnika = db.prepare(
  "INSERT INTO korisnici (ime, email, lozinka_hash, uloga) VALUES (?, ?, ?, ?)"
);

korisnici.forEach(function (k) {
  const hash = bcrypt.hashSync(k.lozinka, 10); // u skripti smijemo čekati, pa koristimo Sync
  upisKorisnika.run(k.ime, k.email, hash, k.uloga);
});

console.log(
  "Baza je napravljena. Knjiga: " + knjige.length +
    ", autora: " + autori.length +
    ", korisnika: " + korisnici.length
);
