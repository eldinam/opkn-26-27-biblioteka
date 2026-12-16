// KONTROLER: početna stranica
// Kontroler prima zahtjev, traži podatke od modela i bira koji view se prikazuje.
// Ne zna odakle su podaci (niz ili baza) niti kako izgleda HTML.

const dayjs = require("dayjs");
require("dayjs/locale/bs");
const Knjiga = require("../models/knjiga");
const Zanimljivost = require("../models/zanimljivost");

dayjs.locale("bs");

// GET /
async function pocetna(req, res, next) {
  try {
    const knjige = await Knjiga.sve();
    const preporuka = await Knjiga.nasumicna();
    const zanimljivost = await Zanimljivost.nasumicna();

    // Kad nema nijedne knjige, nema ni preporuke
    let prijeGodina = null;
    if (preporuka) {
      prijeGodina = dayjs().year() - preporuka.godina;
    }

    res.render("index", {
      naslov: "Biblioteka PMF",
      aktivna: "pocetna",
      datum: dayjs().format("dddd, D. MMMM YYYY."),
      zanimljivost: zanimljivost,
      brojKnjiga: knjige.length,
      preporuka: preporuka,
      prijeGodina: prijeGodina,
    });
  } catch (greska) {
    next(greska); // greška ide na stranicu za grešku (app.js)
  }
}

module.exports = {
  pocetna: pocetna,
};
