// KONTROLER: stranice za knjige (HTML)
const Knjiga = require("../models/knjiga");
const Zaduzenje = require("../models/zaduzenje");
const Autor = require("../models/autor");

// GET /knjige, opciono sa filterima: /knjige?trazi=most&autor=1&sort=godina
async function lista(req, res, next) {
  try {
    const filteri = Knjiga.procitajFiltere(req.query);
    const knjige = await Knjiga.pretrazi(filteri);

    res.render("knjige/lista", {
      naslov: "Knjige",
      aktivna: "knjige",
      knjige: knjige,
      filteri: filteri, // da forma zapamti šta je izabrano
      autori: await Autor.svi(), // za padajuću listu
    });
  } catch (greska) {
    next(greska);
  }
}

// GET /knjige/statistika
async function statistika(req, res, next) {
  try {
    const poZanru = await Knjiga.brojPoZanru();
    const knjige = await Knjiga.sve();

    res.render("knjige/statistika", {
      naslov: "Statistika",
      aktivna: "knjige",
      poZanru: poZanru,
      ukupno: knjige.length,
    });
  } catch (greska) {
    next(greska);
  }
}

// GET /knjige/3
async function detalji(req, res, next) {
  try {
    const id = Number(req.params.id);
    const knjiga = await Knjiga.poId(id);

    if (!knjiga) {
      return res.status(404).render("knjige/nema", {
        naslov: "Knjiga ne postoji",
        aktivna: "knjige",
        id: req.params.id,
      });
    }

    res.render("knjige/detalji", {
      naslov: knjiga.naslov,
      aktivna: "knjige",
      knjiga: knjiga,
      zaduzenje: await Zaduzenje.aktivnoZaKnjigu(knjiga.id), // undefined ako je slobodna
    });
  } catch (greska) {
    next(greska);
  }
}

// Pomoćna: prikaz stranice "knjiga ne postoji" (koriste je detalji, izmjena i brisanje)
function nemaKnjige(req, res) {
  res.status(404).render("knjige/nema", {
    naslov: "Knjiga ne postoji",
    aktivna: "knjige",
    id: req.params.id,
  });
}

// GET /knjige/nova: prazna forma
async function nova(req, res, next) {
  try {
    res.render("knjige/forma", {
      naslov: "Nova knjiga",
      aktivna: "knjige",
      akcija: "/knjige", // kuda forma šalje podatke
      knjiga: {},
      greske: {},
      autori: await Autor.svi(), // za padajuću listu
    });
  } catch (greska) {
    next(greska);
  }
}

// POST /knjige: podaci iz forme stižu u req.body
async function dodaj(req, res, next) {
  try {
    const knjiga = Knjiga.procitaj(req.body);
    const greske = Knjiga.provjeri(knjiga);

    // Ima grešaka: ista forma ponovo, sa porukama i unesenim vrijednostima
    if (Object.keys(greske).length > 0) {
      return res.status(400).render("knjige/forma", {
        naslov: "Nova knjiga",
        aktivna: "knjige",
        akcija: "/knjige",
        knjiga: knjiga,
        greske: greske,
        autori: await Autor.svi(),
      });
    }

    const id = await Knjiga.dodaj(knjiga);
    res.redirect("/knjige/" + id); // poslije POST-a uvijek redirect
  } catch (greska) {
    next(greska);
  }
}

// GET /knjige/3/izmijeni: forma popunjena podacima knjige
async function urediForma(req, res, next) {
  try {
    const knjiga = await Knjiga.poId(Number(req.params.id));
    if (!knjiga) {
      return nemaKnjige(req, res);
    }

    res.render("knjige/forma", {
      naslov: "Izmjena: " + knjiga.naslov,
      aktivna: "knjige",
      akcija: "/knjige/" + knjiga.id + "/izmijeni",
      knjiga: knjiga,
      greske: {},
      autori: await Autor.svi(),
    });
  } catch (greska) {
    next(greska);
  }
}

// POST /knjige/3/izmijeni
async function izmijeni(req, res, next) {
  try {
    const id = Number(req.params.id);
    const knjiga = Knjiga.procitaj(req.body);
    const greske = Knjiga.provjeri(knjiga);

    if (Object.keys(greske).length > 0) {
      return res.status(400).render("knjige/forma", {
        naslov: "Izmjena knjige",
        aktivna: "knjige",
        akcija: "/knjige/" + id + "/izmijeni",
        knjiga: knjiga,
        greske: greske,
        autori: await Autor.svi(),
      });
    }

    const postojala = await Knjiga.izmijeni(id, knjiga);
    if (!postojala) {
      return nemaKnjige(req, res);
    }

    res.redirect("/knjige/" + id);
  } catch (greska) {
    next(greska);
  }
}

// GET /knjige/3/obrisi: stranica koja pita "Da li ste sigurni?"
async function potvrdaBrisanja(req, res, next) {
  try {
    const knjiga = await Knjiga.poId(Number(req.params.id));
    if (!knjiga) {
      return nemaKnjige(req, res);
    }

    res.render("knjige/obrisi", {
      naslov: "Brisanje: " + knjiga.naslov,
      aktivna: "knjige",
      knjiga: knjiga,
      zaduzenje: await Zaduzenje.aktivnoZaKnjigu(knjiga.id),
    });
  } catch (greska) {
    next(greska);
  }
}

// POST /knjige/3/obrisi: stvarno brisanje
async function obrisi(req, res, next) {
  try {
    const knjiga = await Knjiga.poId(Number(req.params.id));
    if (!knjiga) {
      return nemaKnjige(req, res);
    }

    // Zadužena knjiga se ne može obrisati (bonus)
    const zaduzenje = await Zaduzenje.aktivnoZaKnjigu(knjiga.id);
    if (zaduzenje) {
      return res.status(409).render("knjige/obrisi", {
        naslov: "Brisanje: " + knjiga.naslov,
        aktivna: "knjige",
        knjiga: knjiga,
        zaduzenje: zaduzenje,
      });
    }

    await Knjiga.obrisi(knjiga.id);
    res.redirect("/knjige");
  } catch (greska) {
    next(greska);
  }
}

module.exports = {
  lista: lista,
  statistika: statistika,
  detalji: detalji,
  nova: nova,
  dodaj: dodaj,
  urediForma: urediForma,
  izmijeni: izmijeni,
  potvrdaBrisanja: potvrdaBrisanja,
  obrisi: obrisi,
};
