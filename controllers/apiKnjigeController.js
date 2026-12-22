// KONTROLER: JSON API za knjige
// Isti model kao za HTML stranice, samo se umjesto res.render vraća res.json.
const Knjiga = require("../models/knjiga");
const Zaduzenje = require("../models/zaduzenje");

// GET /api/knjige, opciono ?od=1950&do=1970
async function sve(req, res, next) {
  try {
    let od = null;
    let doGodine = null; // "do" je rezervisana riječ u JS-u
    if (req.query.od) {
      od = Number(req.query.od);
    }
    if (req.query.do) {
      doGodine = Number(req.query.do);
    }

    // Provjera ulaza je posao kontrolera: model dobija samo ispravne podatke
    if (Number.isNaN(od) || Number.isNaN(doGodine)) {
      return res
        .status(400)
        .json({ greska: "Parametri od i do moraju biti brojevi" });
    }

    const knjige = await Knjiga.izPerioda(od, doGodine);
    res.json(knjige);
  } catch (greska) {
    next(greska);
  }
}

// GET /api/knjige/broj
async function broj(req, res, next) {
  try {
    const knjige = await Knjiga.sve();
    res.json({ broj: knjige.length });
  } catch (greska) {
    next(greska);
  }
}

// GET /api/knjige/nasumicna
async function nasumicna(req, res, next) {
  try {
    const knjiga = await Knjiga.nasumicna();
    res.json(knjiga);
  } catch (greska) {
    next(greska);
  }
}

// GET /api/knjige/nasumicna/3
async function nasumicne(req, res, next) {
  try {
    const broj = Number(req.params.broj);

    if (!Number.isInteger(broj) || broj < 1) {
      return res
        .status(400)
        .json({ greska: "Broj mora biti pozitivan cijeli broj" });
    }

    const knjige = await Knjiga.nasumicne(broj);
    res.json(knjige);
  } catch (greska) {
    next(greska);
  }
}

// GET /api/knjige/autori
async function autori(req, res, next) {
  try {
    const autori = await Knjiga.autori();
    res.json(autori);
  } catch (greska) {
    next(greska);
  }
}

// GET /api/knjige/statistika
async function statistika(req, res, next) {
  try {
    const poZanru = await Knjiga.brojPoZanru();
    res.json(poZanru);
  } catch (greska) {
    next(greska);
  }
}

// GET /api/knjige/zanr/roman
async function poZanru(req, res, next) {
  try {
    const knjige = await Knjiga.poZanru(req.params.zanr);

    if (knjige.length === 0) {
      return res
        .status(404)
        .json({ greska: "Nema knjiga u žanru " + req.params.zanr });
    }
    res.json(knjige);
  } catch (greska) {
    next(greska);
  }
}

// GET /api/knjige/naslov/dervis-i-smrt
async function poSlugu(req, res, next) {
  try {
    const knjiga = await Knjiga.poSlugu(req.params.slug);

    if (!knjiga) {
      return res
        .status(404)
        .json({ greska: "Ne postoji knjiga sa adresom " + req.params.slug });
    }
    res.json(knjiga);
  } catch (greska) {
    next(greska);
  }
}

// GET /api/knjige/3
async function poId(req, res, next) {
  try {
    const knjiga = await Knjiga.poId(Number(req.params.id));

    if (!knjiga) {
      return res
        .status(404)
        .json({ greska: "Knjiga " + req.params.id + " ne postoji" });
    }
    res.json(knjiga);
  } catch (greska) {
    next(greska);
  }
}

// POST /api/knjige: JSON u tijelu zahtjeva, npr. { "naslov": "...", "autor": "...", "godina": 1980, "zanr": "roman" }
async function dodaj(req, res, next) {
  try {
    const knjiga = Knjiga.procitaj(req.body);
    const greske = Knjiga.provjeri(knjiga);

    if (Object.keys(greske).length > 0) {
      return res.status(400).json({ greske: greske });
    }

    const id = await Knjiga.dodaj(knjiga);
    const nova = await Knjiga.poId(id);
    res.status(201).json(nova); // 201 Created: nešto je napravljeno
  } catch (greska) {
    next(greska);
  }
}

// PUT /api/knjige/3: zamijeni sve podatke knjige
async function izmijeni(req, res, next) {
  try {
    const id = Number(req.params.id);
    const knjiga = Knjiga.procitaj(req.body);
    const greske = Knjiga.provjeri(knjiga);

    if (Object.keys(greske).length > 0) {
      return res.status(400).json({ greske: greske });
    }

    const postojala = await Knjiga.izmijeni(id, knjiga);
    if (!postojala) {
      return res.status(404).json({ greska: "Knjiga " + req.params.id + " ne postoji" });
    }

    const izmijenjena = await Knjiga.poId(id);
    res.json(izmijenjena);
  } catch (greska) {
    next(greska);
  }
}

// DELETE /api/knjige/3
async function obrisi(req, res, next) {
  try {
    const id = Number(req.params.id);
    const zaduzenje = await Zaduzenje.aktivnoZaKnjigu(id);
    if (zaduzenje) {
      return res.status(409).json({ greska: "Knjiga je zadužena i ne može se obrisati" });
    }

    const postojala = await Knjiga.obrisi(id);
    if (!postojala) {
      return res.status(404).json({ greska: "Knjiga " + req.params.id + " ne postoji" });
    }

    res.status(204).end(); // 204 No Content: uspjelo, nema šta vratiti
  } catch (greska) {
    next(greska);
  }
}

module.exports = {
  dodaj: dodaj,
  izmijeni: izmijeni,
  obrisi: obrisi,
  sve: sve,
  broj: broj,
  nasumicna: nasumicna,
  nasumicne: nasumicne,
  autori: autori,
  statistika: statistika,
  poZanru: poZanru,
  poSlugu: poSlugu,
  poId: poId,
};
