// MODEL: korisnici
// Lozinku nikad ne čuvamo. U bazi je samo hash: iz lozinke se lako napravi hash,
// ali se iz hasha ne može dobiti lozinka.
const bcrypt = require("bcrypt");
const db = require("../db/db");

// Jedan korisnik po id-u. Ako ne postoji, vraća undefined.
// Ne uzimamo kolonu lozinka_hash, jer nikome izvan ovog fajla ne treba.
async function poId(id) {
  return db.prepare("SELECT id, ime, email, uloga FROM korisnici WHERE id = ?").get(id);
}

// Da li neko već koristi ovaj email
async function emailZauzet(email) {
  const red = db.prepare("SELECT id FROM korisnici WHERE email = ?").get(email);
  return red !== undefined;
}

// Iz forme za registraciju uzme samo ova polja.
// Ulogu namjerno ne čitamo: korisnik ne smije sam sebi dati ulogu admin.
function procitaj(podaci) {
  return {
    ime: String(podaci.ime || "").trim(),
    email: String(podaci.email || "").trim().toLowerCase(),
    lozinka: String(podaci.lozinka || ""),
    lozinka2: String(podaci.lozinka2 || ""),
  };
}

// Provjera podataka za registraciju. Prazan objekat {} znači da je sve u redu.
function provjeri(korisnik) {
  const greske = {};

  if (korisnik.ime === "") {
    greske.ime = "Ime je obavezno.";
  }

  if (!korisnik.email.includes("@")) {
    greske.email = "Upišite ispravan email.";
  }

  if (korisnik.lozinka.length < 8) {
    greske.lozinka = "Lozinka mora imati najmanje 8 znakova.";
  } else if (Buffer.byteLength(korisnik.lozinka) > 72) {
    greske.lozinka = "Lozinka je preduga."; // bcrypt gleda samo prva 72 bajta
  }

  if (korisnik.lozinka !== korisnik.lozinka2) {
    greske.lozinka2 = "Lozinke se ne podudaraju.";
  }

  return greske;
}

// INSERT: novi korisnik je uvijek član. Vraća id novog korisnika.
async function dodaj(korisnik) {
  // 10 = koliko je računanje hasha "skupo". Veći broj: sporije i za nas i za napadača.
  const hash = await bcrypt.hash(korisnik.lozinka, 10);

  const rezultat = db
    .prepare("INSERT INTO korisnici (ime, email, lozinka_hash, uloga) VALUES (?, ?, ?, 'clan')")
    .run(korisnik.ime, korisnik.email, hash);

  return rezultat.lastInsertRowid;
}

// Provjera emaila i lozinke pri prijavi. Vraća korisnika, ili null ako podaci nisu tačni.
async function provjeriPrijavu(email, lozinka) {
  const red = db.prepare("SELECT * FROM korisnici WHERE email = ?").get(email);
  if (!red) {
    return null;
  }

  // compare napravi hash od upisane lozinke i uporedi ga sa onim iz baze
  const tacna = await bcrypt.compare(lozinka, red.lozinka_hash);
  if (!tacna) {
    return null;
  }

  return poId(red.id);
}

module.exports = {
  poId: poId,
  emailZauzet: emailZauzet,
  procitaj: procitaj,
  provjeri: provjeri,
  dodaj: dodaj,
  provjeriPrijavu: provjeriPrijavu,
};
