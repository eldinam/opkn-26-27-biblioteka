// MODEL: autori
// Jedino mjesto koje zna odakle dolaze podaci o autorima: tabela "autori" u bazi.
const db = require("../db/db");

// Svi autori
async function svi() {
  return db.prepare("SELECT * FROM autori ORDER BY id").all();
}

// Jedan autor po id-u. Ako ne postoji, vraća undefined.
async function poId(id) {
  return db.prepare("SELECT * FROM autori WHERE id = ?").get(id);
}

// ---------- Upis, izmjena, brisanje ----------

// Iz podataka forme (ili JSON-a) uzme samo polja autora i očisti razmake.
function procitaj(podaci) {
  return {
    ime: String(podaci.ime || "").trim(),
    rodjen: String(podaci.rodjen || "").trim(),
    umro: String(podaci.umro || "").trim(),
    opis: String(podaci.opis || "").trim(),
  };
}

// Provjera podataka. Prazan objekat {} znači da je sve u redu.
function provjeri(autor) {
  const greske = {};
  const ovaGodina = new Date().getFullYear();
  const rodjen = Number(autor.rodjen);
  const umro = Number(autor.umro);

  if (autor.ime === "") {
    greske.ime = "Ime je obavezno.";
  } else if (autor.ime.length > 100) {
    greske.ime = "Ime može imati najviše 100 znakova.";
  }

  if (!Number.isInteger(rodjen) || rodjen < 1 || rodjen > ovaGodina) {
    greske.rodjen = "Godina rođenja mora biti cijeli broj od 1 do " + ovaGodina + ".";
  }

  // Godina smrti nije obavezna, pa je provjeravamo samo ako je upisana
  if (autor.umro !== "") {
    if (!Number.isInteger(umro) || umro < 1 || umro > ovaGodina) {
      greske.umro = "Godina smrti mora biti cijeli broj od 1 do " + ovaGodina + ".";
    } else if (umro < rodjen) {
      greske.umro = "Godina smrti ne može biti prije godine rođenja.";
    }
  }

  return greske;
}

// Prazno polje "umro" u bazu ide kao null, a upisano kao broj
function godinaSmrti(autor) {
  if (autor.umro === "") {
    return null;
  }
  return Number(autor.umro);
}

// INSERT: doda autora i vrati njegov novi id
async function dodaj(autor) {
  const rezultat = db
    .prepare("INSERT INTO autori (ime, rodjen, umro, opis) VALUES (?, ?, ?, ?)")
    .run(autor.ime, Number(autor.rodjen), godinaSmrti(autor), autor.opis);

  return rezultat.lastInsertRowid;
}

// UPDATE: izmijeni autora. Vraća true ako je autor postojao.
async function izmijeni(id, autor) {
  // Ime se mijenja samo ovdje. Knjige čuvaju autor_id, pa odmah prikazuju novo ime.
  const rezultat = db
    .prepare("UPDATE autori SET ime = ?, rodjen = ?, umro = ?, opis = ? WHERE id = ?")
    .run(autor.ime, Number(autor.rodjen), godinaSmrti(autor), autor.opis, id);
  return rezultat.changes > 0;
}

// DELETE: obriše autora. Vraća true ako je autor postojao.
async function obrisi(id) {
  const rezultat = db.prepare("DELETE FROM autori WHERE id = ?").run(id);
  return rezultat.changes > 0;
}

module.exports = {
  svi: svi,
  poId: poId,
  procitaj: procitaj,
  provjeri: provjeri,
  dodaj: dodaj,
  izmijeni: izmijeni,
  obrisi: obrisi,
};
