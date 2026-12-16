// MODEL: knjige
// Jedino mjesto u aplikaciji koje zna ODAKLE dolaze podaci o knjigama.
// Od V_06 to je tabela "knjige" u SQLite bazi. Kontroleri i viewovi se nisu promijenili.
//
// db.prepare(sql) pripremi upit, a zatim:
//   .all(...)  vrati niz svih redova
//   .get(...)  vrati jedan red (ili undefined ako ga nema)
// Upitnik (?) je mjesto za vrijednost. Vrijednost se nikad ne lijepi u tekst upita.

const slugify = require("slugify");
const db = require("../db/db");

// Sve knjige
async function sve() {
  return db.prepare("SELECT * FROM knjige ORDER BY id").all();
}

// Jedna knjiga po id-u. Ako ne postoji, vraća undefined.
async function poId(id) {
  return db.prepare("SELECT * FROM knjige WHERE id = ?").get(id);
}

// Knjige izdate između dvije godine. Ako je granica null, ne gleda se.
async function izPerioda(od, doGodine) {
  let sql = "SELECT * FROM knjige WHERE 1 = 1"; // 1 = 1 je uvijek tačno, da možemo dodavati AND
  const vrijednosti = [];

  if (od !== null) {
    sql = sql + " AND godina >= ?";
    vrijednosti.push(od);
  }
  if (doGodine !== null) {
    sql = sql + " AND godina <= ?";
    vrijednosti.push(doGodine);
  }

  return db.prepare(sql + " ORDER BY godina").all(vrijednosti);
}

// Knjige jednog žanra (bez obzira na velika i mala slova)
async function poZanru(zanr) {
  return db.prepare("SELECT * FROM knjige WHERE LOWER(zanr) = LOWER(?)").all(zanr);
}

// Knjige jednog autora, po imenu autora
async function poAutoru(ime) {
  return db.prepare("SELECT * FROM knjige WHERE autor = ? ORDER BY godina").all(ime);
}

// Knjiga po slugu naslova, npr. "dervis-i-smrt". Slug je kolona u bazi.
async function poSlugu(slug) {
  return db.prepare("SELECT * FROM knjige WHERE slug = ?").get(slug);
}

// Spisak autora bez ponavljanja. DISTINCT izbaci duplikate.
async function autori() {
  const redovi = db.prepare("SELECT DISTINCT autor FROM knjige ORDER BY autor").all();
  // redovi izgledaju ovako: [{ autor: "Ivo Andrić" }, ...], a nama treba samo ime
  return redovi.map(function (red) {
    return red.autor;
  });
}

// Broj knjiga po žanru, npr. { roman: 3, novela: 1, balada: 1 }
// GROUP BY spoji redove istog žanra, a COUNT(*) ih prebroji.
async function brojPoZanru() {
  const redovi = db
    .prepare("SELECT zanr, COUNT(*) AS broj FROM knjige GROUP BY zanr")
    .all();

  const poZanru = {};
  redovi.forEach(function (red) {
    poZanru[red.zanr] = red.broj;
  });
  return poZanru;
}

// Nekoliko različitih nasumičnih knjiga
async function nasumicne(broj) {
  return db.prepare("SELECT * FROM knjige ORDER BY RANDOM() LIMIT ?").all(broj);
}

// Jedna nasumična knjiga
async function nasumicna() {
  return db.prepare("SELECT * FROM knjige ORDER BY RANDOM() LIMIT 1").get();
}

// ---------- Upis, izmjena, brisanje ----------

// Iz podataka forme (ili JSON-a) uzme samo polja knjige i očisti razmake.
// Sve ostaje tekst, da se u formi nakon greške prikaže tačno ono što je korisnik unio.
function procitaj(podaci) {
  return {
    naslov: String(podaci.naslov || "").trim(),
    autor: String(podaci.autor || "").trim(),
    godina: String(podaci.godina || "").trim(),
    zanr: String(podaci.zanr || "").trim(),
  };
}

// Provjera podataka. Vraća objekat sa greškama, npr. { naslov: "Naslov je obavezan." }
// Prazan objekat {} znači da je sve u redu.
function provjeri(knjiga) {
  const greske = {};
  const ovaGodina = new Date().getFullYear();
  const godina = Number(knjiga.godina);

  if (knjiga.naslov === "") {
    greske.naslov = "Naslov je obavezan.";
  } else if (knjiga.naslov.length > 200) {
    greske.naslov = "Naslov može imati najviše 200 znakova.";
  }

  if (knjiga.autor === "") {
    greske.autor = "Autor je obavezan.";
  }

  if (!Number.isInteger(godina) || godina < 1 || godina > ovaGodina) {
    greske.godina = "Godina mora biti cijeli broj od 1 do " + ovaGodina + ".";
  }

  if (knjiga.zanr === "") {
    greske.zanr = "Žanr je obavezan.";
  }

  return greske;
}

// Napravi slug iz naslova. Ako ga već ima DRUGA knjiga, doda broj: "tvrdjava-2", "tvrdjava-3"...
// id je knjiga koju mijenjamo (ona smije zadržati svoj slug). Za novu knjigu id je 0.
function napraviSlug(naslov, id) {
  // Naslov od samih znakova, npr. "!!!", daje prazan slug. Tada koristimo "knjiga".
  const osnova = slugify(naslov, { lower: true, strict: true }) || "knjiga";
  const upit = db.prepare("SELECT id FROM knjige WHERE slug = ? AND id != ?");

  let slug = osnova;
  let broj = 2;
  while (upit.get(slug, id)) {
    slug = osnova + "-" + broj;
    broj = broj + 1;
  }
  return slug;
}

// INSERT: doda knjigu i vrati njen novi id
async function dodaj(knjiga) {
  const slug = napraviSlug(knjiga.naslov, 0);
  const rezultat = db
    .prepare("INSERT INTO knjige (naslov, slug, autor, godina, zanr) VALUES (?, ?, ?, ?, ?)")
    .run(knjiga.naslov, slug, knjiga.autor, Number(knjiga.godina), knjiga.zanr);

  return rezultat.lastInsertRowid; // id koji je baza dodijelila
}

// UPDATE: izmijeni knjigu. Vraća true ako je knjiga postojala.
async function izmijeni(id, knjiga) {
  const slug = napraviSlug(knjiga.naslov, id); // novi naslov znači i novi slug
  const rezultat = db
    .prepare("UPDATE knjige SET naslov = ?, slug = ?, autor = ?, godina = ?, zanr = ? WHERE id = ?")
    .run(knjiga.naslov, slug, knjiga.autor, Number(knjiga.godina), knjiga.zanr, id);

  return rezultat.changes > 0; // changes = broj izmijenjenih redova
}

// DELETE: obriše knjigu. Vraća true ako je knjiga postojala.
async function obrisi(id) {
  const rezultat = db.prepare("DELETE FROM knjige WHERE id = ?").run(id);
  return rezultat.changes > 0;
}

module.exports = {
  procitaj: procitaj,
  provjeri: provjeri,
  dodaj: dodaj,
  izmijeni: izmijeni,
  obrisi: obrisi,
  sve: sve,
  poId: poId,
  izPerioda: izPerioda,
  poZanru: poZanru,
  poAutoru: poAutoru,
  poSlugu: poSlugu,
  autori: autori,
  brojPoZanru: brojPoZanru,
  nasumicne: nasumicne,
  nasumicna: nasumicna,
};
