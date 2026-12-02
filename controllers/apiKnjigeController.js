// KONTROLER: JSON API za knjige
// Isti model kao za HTML stranice, samo se umjesto res.render vraća res.json.
const Knjiga = require("../models/knjiga");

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

module.exports = {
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
