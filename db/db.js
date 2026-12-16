// Konekcija na bazu. Ovaj fajl koriste samo modeli i seed skripta.
// SQLite baza je obični fajl (npr. biblioteka.db) u folderu projekta.

require("dotenv").config({ quiet: true }); // učita podešavanja iz .env u process.env
const path = require("path");
const Database = require("better-sqlite3");

// Ime fajla baze dolazi iz .env. Ako ga nema, koristi se biblioteka.db
const imeFajla = process.env.DB_FAJL || "biblioteka.db";
const putanja = path.join(__dirname, "..", imeFajla);

const db = new Database(putanja);

module.exports = db;
