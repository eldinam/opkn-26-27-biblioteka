// KONTROLER: stranice za autore (HTML)
// Koristi dva modela: autora i knjige (za spisak knjiga autora).
const Autor = require("../models/autor");
const Knjiga = require("../models/knjiga");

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
    const id = Number(req.params.id);
    const autor = await Autor.poId(id);

    // Bonus: autor ne postoji
    if (!autor) {
      return res.status(404).render("autori/nema", {
        naslov: "Autor ne postoji",
        aktivna: "autori",
        id: req.params.id,
      });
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

module.exports = {
  lista: lista,
  detalji: detalji,
};
