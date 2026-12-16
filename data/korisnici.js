// Test nalozi za vježbu. Koristi ih samo seed skripta (db/seed.js).
// Lozinke su ovdje vidljive samo zato što su testne. U bazu se upisuje hash, nikad lozinka.
const korisnici = [
  { ime: "Admin Biblioteke", email: "admin@biblioteka.ba", lozinka: "admin12345", uloga: "admin" },
  { ime: "Član Biblioteke", email: "clan@biblioteka.ba", lozinka: "clan12345", uloga: "clan" },
];

module.exports = korisnici;
