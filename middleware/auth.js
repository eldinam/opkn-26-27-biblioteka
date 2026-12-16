// MIDDLEWARE: ko je korisnik i šta smije
// Middleware je funkcija koja se izvrši PRIJE kontrolera.
//   next()       pusti zahtjev dalje
//   bez next()   zahtjev staje ovdje, a odgovor šaljemo mi
//
// console.log redovi su tu da u terminalu vidimo put svakog zahtjeva.
const Korisnik = require("../models/korisnik");

// AUTENTIFIKACIJA: ko je poslao zahtjev?
// Radi za svaki zahtjev (app.js). U sesiji je samo id, a ostalo čitamo iz baze.
async function ucitajKorisnika(req, res, next) {
  try {
    req.korisnik = null;
    console.log("\n1. zahtjev:   " + req.method + " " + req.originalUrl);
    console.log("2. sesija:    korisnikId = " + (req.session.korisnikId || "nema"));

    if (req.session.korisnikId) {
      const korisnik = await Korisnik.poId(req.session.korisnikId);
      if (korisnik) {
        req.korisnik = korisnik;
      }
    }

    if (req.korisnik) {
      console.log("3. korisnik:  " + req.korisnik.ime + " (" + req.korisnik.uloga + ")");
    } else {
      console.log("3. korisnik:  gost");
    }

    // Sve iz res.locals vide svi viewovi, npr. navigacija
    res.locals.korisnik = req.korisnik;
    next();
  } catch (greska) {
    next(greska);
  }
}

// AUTORIZACIJA: dalje smije samo prijavljen korisnik
function samoPrijavljeni(req, res, next) {
  if (!req.korisnik) {
    console.log("4. smije li?  NE, nije prijavljen: ide na /prijava");
    return res.redirect("/prijava");
  }
  console.log("4. smije li?  DA, ide u kontroler");
  next();
}

// AUTORIZACIJA: dalje smije samo admin
function samoAdmin(req, res, next) {
  if (!req.korisnik) {
    console.log("4. smije li?  NE, nije prijavljen: ide na /prijava");
    return res.redirect("/prijava");
  }
  if (req.korisnik.uloga !== "admin") {
    console.log("4. smije li?  NE, nije admin: 403");
    return res.status(403).render("zabranjeno", { naslov: "Nemate pristup" });
  }
  console.log("4. smije li?  DA, ide u kontroler");
  next();
}

// Isto pravilo za API. Program ne treba stranicu za prijavu, nego status i JSON.
function samoAdminApi(req, res, next) {
  if (!req.korisnik) {
    console.log("4. smije li?  NE, nije prijavljen: 401");
    return res.status(401).json({ greska: "Niste prijavljeni" }); // 401: ne znam ko si
  }
  if (req.korisnik.uloga !== "admin") {
    console.log("4. smije li?  NE, nije admin: 403");
    return res.status(403).json({ greska: "Nemate pravo na ovu akciju" }); // 403: znam ko si, ali ne smiješ
  }
  console.log("4. smije li?  DA, ide u kontroler");
  next();
}

module.exports = {
  ucitajKorisnika: ucitajKorisnika,
  samoPrijavljeni: samoPrijavljeni,
  samoAdmin: samoAdmin,
  samoAdminApi: samoAdminApi,
};
