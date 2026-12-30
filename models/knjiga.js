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

// Početak svakog upita koji čita knjige: knjiga zajedno sa imenom autora iz druge tabele.
//   LEFT JOIN ... ON   spoji knjigu sa autorom čiji je id jednak autor_id
//   LEFT               zadrži i knjige bez autora (sa običnim JOIN bi nestale)
//   COALESCE           ako ime ne postoji (NULL), uzmi drugi tekst
//   AS autor           rezultat se zove "autor", pa se viewovi nisu morali mijenjati
const KNJIGE_SA_AUTOROM = `
  SELECT knjige.*, COALESCE(autori.ime, 'nepoznat autor') AS autor
  FROM knjige
  LEFT JOIN autori ON knjige.autor_id = autori.id
`;

// Sve knjige
async function sve() {
  return db.prepare(KNJIGE_SA_AUTOROM + " ORDER BY knjige.id").all();
}

// Jedna knjiga po id-u. Ako ne postoji, vraća undefined.
async function poId(id) {
  return db.prepare(KNJIGE_SA_AUTOROM + " WHERE knjige.id = ?").get(id);
}

// Iz adrese (req.query) uzme samo filtere koje poznajemo. Prazan tekst znači da filter nije izabran.
function procitajFiltere(upit) {
  return {
    trazi: String(upit.trazi || "").trim(),
    autor: String(upit.autor || ""),
    od: String(upit.od || ""),
    do: String(upit.do || ""),
    sort: String(upit.sort || "naslov"),
  };
}

// Pretraga, filteri i sortiranje. Upit se gradi dio po dio, samo od filtera koji su izabrani.
async function pretrazi(filteri) {
  let sql = KNJIGE_SA_AUTOROM + " WHERE 1 = 1"; // 1 = 1 je uvijek tačno, da možemo dodavati AND
  const vrijednosti = [];

  if (filteri.trazi !== "") {
    // % znači "bilo šta": %most% nađe "most" bilo gdje u tekstu
    sql = sql + " AND (knjige.naslov LIKE ? OR autori.ime LIKE ?)";
    vrijednosti.push("%" + filteri.trazi + "%", "%" + filteri.trazi + "%");
  }
  if (filteri.autor !== "") {
    sql = sql + " AND knjige.autor_id = ?";
    vrijednosti.push(Number(filteri.autor));
  }
  if (filteri.od !== "") {
    sql = sql + " AND knjige.godina >= ?";
    vrijednosti.push(Number(filteri.od));
  }
  if (filteri.do !== "") {
    sql = sql + " AND knjige.godina <= ?";
    vrijednosti.push(Number(filteri.do));
  }

  // Ime kolone ne može biti upitnik (?). Zato korisnikov tekst samo poredimo,
  // a u upit ide isključivo tekst koji smo mi napisali.
  if (filteri.sort === "godina") {
    sql = sql + " ORDER BY knjige.godina, knjige.naslov";
  } else if (filteri.sort === "najnovije") {
    sql = sql + " ORDER BY knjige.godina DESC, knjige.naslov";
  } else if (filteri.sort === "autor") {
    sql = sql + " ORDER BY autor, knjige.naslov";
  } else {
    sql = sql + " ORDER BY knjige.naslov";
  }

  return db.prepare(sql).all(vrijednosti);
}

// Knjige jednog žanra (bez obzira na velika i mala slova)
async function poZanru(zanr) {
  return db.prepare(KNJIGE_SA_AUTOROM + " WHERE LOWER(knjige.zanr) = LOWER(?)").all(zanr);
}

// Knjige jednog autora, po id-u autora
async function poAutoru(autorId) {
  return db
    .prepare(KNJIGE_SA_AUTOROM + " WHERE knjige.autor_id = ? ORDER BY knjige.godina")
    .all(autorId);
}

// Knjiga po slugu naslova, npr. "dervis-i-smrt". Slug je kolona u bazi.
async function poSlugu(slug) {
  return db.prepare(KNJIGE_SA_AUTOROM + " WHERE knjige.slug = ?").get(slug);
}

// Imena autora koji imaju bar jednu knjigu. DISTINCT izbaci duplikate.
// Ovdje je običan JOIN: knjige bez autora nas ne zanimaju.
async function autori() {
  const redovi = db
    .prepare(
      "SELECT DISTINCT autori.ime AS autor FROM knjige JOIN autori ON knjige.autor_id = autori.id ORDER BY autori.ime"
    )
    .all();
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
  return db.prepare(KNJIGE_SA_AUTOROM + " ORDER BY RANDOM() LIMIT ?").all(broj);
}

// Jedna nasumična knjiga
async function nasumicna() {
  return db.prepare(KNJIGE_SA_AUTOROM + " ORDER BY RANDOM() LIMIT 1").get();
}

// ---------- Upis, izmjena, brisanje ----------

// Iz podataka forme (ili JSON-a) uzme samo polja knjige i očisti razmake.
// Sve ostaje tekst, da se u formi nakon greške prikaže tačno ono što je korisnik unio.
function procitaj(podaci) {
  return {
    naslov: String(podaci.naslov || "").trim(),
    autor_id: String(podaci.autor_id || "").trim(), // prazno ako autor nije poznat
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

  // Autor nije obavezan, ali ako je izabran, mora postojati u tabeli autori
  if (knjiga.autor_id !== "") {
    const autor = db.prepare("SELECT id FROM autori WHERE id = ?").get(Number(knjiga.autor_id));
    if (!autor) {
      greske.autor_id = "Izabrani autor ne postoji.";
    }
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

// Prazan izbor autora u bazu ide kao null, a izabran kao broj
function idAutora(knjiga) {
  if (knjiga.autor_id === "") {
    return null;
  }
  return Number(knjiga.autor_id);
}

// INSERT: doda knjigu i vrati njen novi id
async function dodaj(knjiga) {
  const slug = napraviSlug(knjiga.naslov, 0);
  const rezultat = db
    .prepare("INSERT INTO knjige (naslov, slug, autor_id, godina, zanr) VALUES (?, ?, ?, ?, ?)")
    .run(knjiga.naslov, slug, idAutora(knjiga), Number(knjiga.godina), knjiga.zanr);

  return rezultat.lastInsertRowid; // id koji je baza dodijelila
}

// UPDATE: izmijeni knjigu. Vraća true ako je knjiga postojala.
async function izmijeni(id, knjiga) {
  const slug = napraviSlug(knjiga.naslov, id); // novi naslov znači i novi slug
  const rezultat = db
    .prepare("UPDATE knjige SET naslov = ?, slug = ?, autor_id = ?, godina = ?, zanr = ? WHERE id = ?")
    .run(knjiga.naslov, slug, idAutora(knjiga), Number(knjiga.godina), knjiga.zanr, id);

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
  procitajFiltere: procitajFiltere,
  pretrazi: pretrazi,
  poZanru: poZanru,
  poAutoru: poAutoru,
  poSlugu: poSlugu,
  autori: autori,
  brojPoZanru: brojPoZanru,
  nasumicne: nasumicne,
  nasumicna: nasumicna,
};
