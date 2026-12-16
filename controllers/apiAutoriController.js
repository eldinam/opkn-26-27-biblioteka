// KONTROLER: JSON API za autore (bonus)
const Autor = require("../models/autor");
const Knjiga = require("../models/knjiga");

// Pomoćna: odgovor kada autor ne postoji
function nemaAutora(req, res) {
  res.status(404).json({ greska: "Autor " + req.params.id + " ne postoji" });
}

// GET /api/autori
async function svi(req, res, next) {
  try {
    const autori = await Autor.svi();
    res.json(autori);
  } catch (greska) {
    next(greska);
  }
}

// GET /api/autori/1
async function poId(req, res, next) {
  try {
    const autor = await Autor.poId(Number(req.params.id));
    if (!autor) {
      return nemaAutora(req, res);
    }
    res.json(autor);
  } catch (greska) {
    next(greska);
  }
}

// POST /api/autori
async function dodaj(req, res, next) {
  try {
    const autor = Autor.procitaj(req.body);
    const greske = Autor.provjeri(autor);

    if (Object.keys(greske).length > 0) {
      return res.status(400).json({ greske: greske });
    }

    const id = await Autor.dodaj(autor);
    const novi = await Autor.poId(id);
    res.status(201).json(novi);
  } catch (greska) {
    next(greska);
  }
}

// PUT /api/autori/1
async function izmijeni(req, res, next) {
  try {
    const id = Number(req.params.id);
    const autor = Autor.procitaj(req.body);
    const greske = Autor.provjeri(autor);

    if (Object.keys(greske).length > 0) {
      return res.status(400).json({ greske: greske });
    }

    const postojao = await Autor.izmijeni(id, autor);
    if (!postojao) {
      return nemaAutora(req, res);
    }

    const izmijenjen = await Autor.poId(id);
    res.json(izmijenjen);
  } catch (greska) {
    next(greska);
  }
}

// DELETE /api/autori/1
async function obrisi(req, res, next) {
  try {
    const autor = await Autor.poId(Number(req.params.id));
    if (!autor) {
      return nemaAutora(req, res);
    }

    const knjige = await Knjiga.poAutoru(autor.ime);
    if (knjige.length > 0) {
      // 409 Conflict: zahtjev je ispravan, ali se kosi sa stanjem u bazi
      return res.status(409).json({ greska: "Autor ima knjige i ne može se obrisati" });
    }

    await Autor.obrisi(autor.id);
    res.status(204).end();
  } catch (greska) {
    next(greska);
  }
}

module.exports = {
  svi: svi,
  poId: poId,
  dodaj: dodaj,
  izmijeni: izmijeni,
  obrisi: obrisi,
};
