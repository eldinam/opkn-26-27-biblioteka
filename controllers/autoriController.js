// KONTROLER: stranice za autore (HTML)
// Koristi dva modela: autora i knjige (za spisak knjiga autora).
const Autor = require("../models/autor");
const Knjiga = require("../models/knjiga");

// Pomoćna: prikaz stranice "autor ne postoji"
function nemaAutora(req, res) {
  res.status(404).render("autori/nema", {
    naslov: "Autor ne postoji",
    aktivna: "autori",
    id: req.params.id,
  });
}

// GET /autori
async function lista(req, res, next) {
  try {
    const autori = await Autor.svi();

    res.render("autori/lista", {
      naslov: "Autori",
      aktivna: "autori",
      autori: autori,
    });
  } catch (greska) {
    next(greska);
  }
}

// GET /autori/1
async function detalji(req, res, next) {
  try {
    const autor = await Autor.poId(Number(req.params.id));
    if (!autor) {
      return nemaAutora(req, res);
    }

    const knjige = await Knjiga.poAutoru(autor.ime);

    res.render("autori/detalji", {
      naslov: autor.ime,
      aktivna: "autori",
      autor: autor,
      knjige: knjige,
    });
  } catch (greska) {
    next(greska);
  }
}

// GET /autori/novi: prazna forma
async function novi(req, res) {
  res.render("autori/forma", {
    naslov: "Novi autor",
    aktivna: "autori",
    akcija: "/autori",
    autor: {},
    greske: {},
  });
}

// POST /autori
async function dodaj(req, res, next) {
  try {
    const autor = Autor.procitaj(req.body);
    const greske = Autor.provjeri(autor);

    if (Object.keys(greske).length > 0) {
      return res.status(400).render("autori/forma", {
        naslov: "Novi autor",
        aktivna: "autori",
        akcija: "/autori",
        autor: autor,
        greske: greske,
      });
    }

    const id = await Autor.dodaj(autor);
    res.redirect("/autori/" + id);
  } catch (greska) {
    next(greska);
  }
}

// GET /autori/1/izmijeni: forma popunjena podacima autora
async function urediForma(req, res, next) {
  try {
    const autor = await Autor.poId(Number(req.params.id));
    if (!autor) {
      return nemaAutora(req, res);
    }

    res.render("autori/forma", {
      naslov: "Izmjena: " + autor.ime,
      aktivna: "autori",
      akcija: "/autori/" + autor.id + "/izmijeni",
      autor: autor,
      greske: {},
    });
  } catch (greska) {
    next(greska);
  }
}

// POST /autori/1/izmijeni
async function izmijeni(req, res, next) {
  try {
    const id = Number(req.params.id);
    const autor = Autor.procitaj(req.body);
    const greske = Autor.provjeri(autor);

    if (Object.keys(greske).length > 0) {
      return res.status(400).render("autori/forma", {
        naslov: "Izmjena autora",
        aktivna: "autori",
        akcija: "/autori/" + id + "/izmijeni",
        autor: autor,
        greske: greske,
      });
    }

    const postojao = await Autor.izmijeni(id, autor);
    if (!postojao) {
      return nemaAutora(req, res);
    }

    res.redirect("/autori/" + id);
  } catch (greska) {
    next(greska);
  }
}

// GET /autori/1/obrisi: pita za potvrdu, ili kaže da brisanje nije moguće
async function potvrdaBrisanja(req, res, next) {
  try {
    const autor = await Autor.poId(Number(req.params.id));
    if (!autor) {
      return nemaAutora(req, res);
    }

    const knjige = await Knjiga.poAutoru(autor.ime);

    res.render("autori/obrisi", {
      naslov: "Brisanje: " + autor.ime,
      aktivna: "autori",
      autor: autor,
      brojKnjiga: knjige.length,
    });
  } catch (greska) {
    next(greska);
  }
}

// POST /autori/1/obrisi: stvarno brisanje
async function obrisi(req, res, next) {
  try {
    const autor = await Autor.poId(Number(req.params.id));
    if (!autor) {
      return nemaAutora(req, res);
    }

    // Provjera mora biti i ovdje: POST se može poslati i bez naše stranice
    const knjige = await Knjiga.poAutoru(autor.ime);
    if (knjige.length > 0) {
      return res.status(409).render("autori/obrisi", {
        naslov: "Brisanje: " + autor.ime,
        aktivna: "autori",
        autor: autor,
        brojKnjiga: knjige.length,
      });
    }

    await Autor.obrisi(autor.id);
    res.redirect("/autori");
  } catch (greska) {
    next(greska);
  }
}

module.exports = {
  lista: lista,
  detalji: detalji,
  novi: novi,
  dodaj: dodaj,
  urediForma: urediForma,
  izmijeni: izmijeni,
  potvrdaBrisanja: potvrdaBrisanja,
  obrisi: obrisi,
};
