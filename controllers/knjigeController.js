// KONTROLER: stranice za knjige (HTML)
const Knjiga = require("../models/knjiga");

// GET /knjige
async function lista(req, res, next) {
  try {
    const knjige = await Knjiga.sve();

    res.render("knjige/lista", {
      naslov: "Knjige",
      aktivna: "knjige",
      knjige: knjige,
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
    });
  } catch (greska) {
    next(greska);
  }
}

module.exports = {
  lista: lista,
  statistika: statistika,
  detalji: detalji,
};
