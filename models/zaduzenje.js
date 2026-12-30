// MODEL: zaduženja
// Jedan red u tabeli: ko je zadužio, koju knjigu, kada, i kada je vratio.
// Dok knjiga nije vraćena, kolona "vraceno" je NULL. To zovemo aktivno zaduženje.
const dayjs = require("dayjs");
const db = require("../db/db");

// Današnji datum, npr. "2026-12-23". U ovom obliku se datumi u bazi ispravno sortiraju.
function danas() {
  return dayjs().format("YYYY-MM-DD");
}

// Jedno zaduženje po id-u. Ako ne postoji, vraća undefined.
async function poId(id) {
  return db.prepare("SELECT * FROM zaduzenja WHERE id = ?").get(id);
}

// Aktivno zaduženje jedne knjige, ili undefined ako je knjiga slobodna
async function aktivnoZaKnjigu(knjigaId) {
  return db
    .prepare("SELECT * FROM zaduzenja WHERE knjiga_id = ? AND vraceno IS NULL")
    .get(knjigaId);
}

// Sva zaduženja jednog korisnika, najnovija prva, zajedno sa naslovom knjige
async function zaKorisnika(korisnikId) {
  return db
    .prepare(`
      SELECT zaduzenja.*, knjige.naslov
      FROM zaduzenja
      JOIN knjige ON zaduzenja.knjiga_id = knjige.id
      WHERE zaduzenja.korisnik_id = ?
      ORDER BY zaduzenja.id DESC
    `)
    .all(korisnikId);
}

// Sva aktivna zaduženja, za admina. Dva JOIN-a: ko je zadužio i koju knjigu.
async function svaAktivna() {
  return db
    .prepare(`
      SELECT zaduzenja.*, knjige.naslov, korisnici.ime, korisnici.email
      FROM zaduzenja
      JOIN knjige ON zaduzenja.knjiga_id = knjige.id
      JOIN korisnici ON zaduzenja.korisnik_id = korisnici.id
      WHERE zaduzenja.vraceno IS NULL
      ORDER BY zaduzenja.id
    `)
    .all();
}

// INSERT: zaduži knjigu. Vraća false ako je knjiga već zadužena.
async function zaduzi(korisnikId, knjigaId) {
  const aktivno = await aktivnoZaKnjigu(knjigaId);
  if (aktivno) {
    return false;
  }

  db.prepare("INSERT INTO zaduzenja (korisnik_id, knjiga_id, zaduzeno) VALUES (?, ?, ?)")
    .run(korisnikId, knjigaId, danas());
  return true;
}

// UPDATE: vraćanje knjige. Red ne brišemo, da ostane historija.
async function vrati(id) {
  db.prepare("UPDATE zaduzenja SET vraceno = ? WHERE id = ? AND vraceno IS NULL")
    .run(danas(), id);
}

module.exports = {
  poId: poId,
  aktivnoZaKnjigu: aktivnoZaKnjigu,
  zaKorisnika: zaKorisnika,
  svaAktivna: svaAktivna,
  zaduzi: zaduzi,
  vrati: vrati,
};
