// KONTROLER: registracija, prijava, odjava i profil
const Korisnik = require("../models/korisnik");

// Pomoćna: upiše korisnika u sesiju i vodi ga na početnu.
// regenerate napravi novu sesiju sa novim id-om, pa stari kolačić više ne vrijedi.
function zapocniSesiju(req, res, next, korisnikId) {
  req.session.regenerate(function (greska) {
    if (greska) {
      return next(greska);
    }
    req.session.korisnikId = korisnikId; // od sada server zna ko je ovo
    res.redirect("/");
  });
}

// GET /registracija
async function registracijaForma(req, res) {
  res.render("korisnici/registracija", {
    naslov: "Registracija",
    aktivna: "registracija",
    podaci: {},
    greske: {},
  });
}

// POST /registracija
async function registracija(req, res, next) {
  try {
    const podaci = Korisnik.procitaj(req.body);
    const greske = Korisnik.provjeri(podaci);
    b;

    if (!greske.email && (await Korisnik.emailZauzet(podaci.email))) {
      greske.email = "Korisnik sa ovim emailom već postoji.";
    }

    if (Object.keys(greske).length > 0) {
      return res.status(400).render("korisnici/registracija", {
        naslov: "Registracija",
        aktivna: "registracija",
        podaci: podaci,
        greske: greske,
      });
    }

    const id = await Korisnik.dodaj(podaci);
    zapocniSesiju(req, res, next, id); // poslije registracije je odmah prijavljen
  } catch (greska) {
    next(greska);
  }
}

// GET /prijava
async function prijavaForma(req, res) {
  res.render("korisnici/prijava", {
    naslov: "Prijava",
    aktivna: "prijava",
    email: "",
    poruka: "",
  });
}

// POST /prijava
async function prijava(req, res, next) {
  try {
    const podaci = Korisnik.procitaj(req.body);
    const korisnik = await Korisnik.provjeriPrijavu(
      podaci.email,
      podaci.lozinka,
    );

    if (!korisnik) {
      // Ista poruka za pogrešan email i pogrešnu lozinku:
      // tako napadač ne može saznati koji emailovi postoje
      return res.status(401).render("korisnici/prijava", {
        naslov: "Prijava",
        aktivna: "prijava",
        email: podaci.email,
        poruka: "Pogrešan email ili lozinka.",
      });
    }

    zapocniSesiju(req, res, next, korisnik.id);
  } catch (greska) {
    next(greska);
  }
}

// POST /odjava: obriše sesiju na serveru i kolačić u browseru
async function odjava(req, res, next) {
  req.session.destroy(function (greska) {
    if (greska) {
      return next(greska);
    }
    res.clearCookie("connect.sid"); // connect.sid je ime koje daje express-session
    res.redirect("/");
  });
}

// GET /profil: vidi ga samo prijavljen korisnik (samoPrijavljeni u rutama)
async function profil(req, res) {
  res.render("korisnici/profil", {
    naslov: "Moj profil",
    aktivna: "profil",
  });
}

module.exports = {
  registracijaForma: registracijaForma,
  registracija: registracija,
  prijavaForma: prijavaForma,
  prijava: prijava,
  odjava: odjava,
  profil: profil,
};
