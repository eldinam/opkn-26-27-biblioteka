// KONTROLER: zaduživanje i vraćanje knjiga
// Sve rute su iza samoPrijavljeni ili samoAdmin, pa req.korisnik ovdje uvijek postoji.
const Zaduzenje = require("../models/zaduzenje");
const Knjiga = require("../models/knjiga");
const Korisnik = require("../models/korisnik");

// GET /zaduzenja/moja
async function moja(req, res, next) {
  try {
    // Id uzimamo iz sesije, a ne iz adrese: tako svako vidi samo svoja zaduženja
    const zaduzenja = await Zaduzenje.zaKorisnika(req.korisnik.id);

    // U zaduženju piše samo knjiga_id, pa za svako tražimo i knjigu
    for (const zaduzenje of zaduzenja) {
      zaduzenje.knjiga = await Knjiga.poId(zaduzenje.knjiga_id);
    }

    res.render("zaduzenja/moja", {
      naslov: "Moja zaduženja",
      zaduzenja: zaduzenja,
    });
  } catch (greska) {
    next(greska);
  }
}

// GET /zaduzenja/aktivna: samo admin (bonus)
async function aktivna(req, res, next) {
  try {
    const zaduzenja = await Zaduzenje.svaAktivna();

    for (const zaduzenje of zaduzenja) {
      zaduzenje.knjiga = await Knjiga.poId(zaduzenje.knjiga_id);
      zaduzenje.clan = await Korisnik.poId(zaduzenje.korisnik_id);
    }

    res.render("zaduzenja/aktivna", {
      naslov: "Aktivna zaduženja",
      zaduzenja: zaduzenja,
    });
  } catch (greska) {
    next(greska);
  }
}

// POST /zaduzenja: forma na stranici knjige šalje knjiga_id
async function zaduzi(req, res, next) {
  try {
    const knjiga = await Knjiga.poId(Number(req.body.knjiga_id));
    if (!knjiga) {
      return res.status(404).render("knjige/nema", {
        naslov: "Knjiga ne postoji",
        aktivna: "knjige",
        id: req.body.knjiga_id,
      });
    }

    const uspjelo = await Zaduzenje.zaduzi(req.korisnik.id, knjiga.id);
    if (!uspjelo) {
      // Već je zadužena: ista stranica knjige, sa porukom umjesto dugmeta
      return res.status(409).render("knjige/detalji", {
        naslov: knjiga.naslov,
        aktivna: "knjige",
        knjiga: knjiga,
        zaduzenje: await Zaduzenje.aktivnoZaKnjigu(knjiga.id),
      });
    }

    res.redirect("/zaduzenja/moja");
  } catch (greska) {
    next(greska);
  }
}

// POST /zaduzenja/5/vrati
async function vrati(req, res, next) {
  try {
    const zaduzenje = await Zaduzenje.poId(Number(req.params.id));

    // VLASNIŠTVO: zaduženje mora biti od ovog korisnika.
    // Isti odgovor i kad ne postoji, da se ne otkriva šta su drugi zadužili.
    if (!zaduzenje || zaduzenje.korisnik_id !== req.korisnik.id) {
      return res.status(403).render("zabranjeno", {
        naslov: "Nemate pristup",
        poruka: "Možete vratiti samo knjigu koju ste sami zadužili.",
      });
    }

    await Zaduzenje.vrati(zaduzenje.id);
    res.redirect("/zaduzenja/moja");
  } catch (greska) {
    next(greska);
  }
}

module.exports = {
  moja: moja,
  aktivna: aktivna,
  zaduzi: zaduzi,
  vrati: vrati,
};
