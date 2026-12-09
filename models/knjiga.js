// MODEL: knjige
// Jedino mjesto u aplikaciji koje zna ODAKLE dolaze podaci o knjigama.
// Sada je to niz iz data/knjige.js. U V_06 ovdje dolazi baza, a ostatak aplikacije se ne mijenja.
//
// Sve funkcije su async: vraćaju Promise, isto kao što će ga vraćati kad budu čitale iz baze.
// Zato ih kontroler poziva sa await.

const slugify = require("slugify");
const knjige = require("../data/knjige");

// Sve knjige
async function sve() {
  return knjige;
}

// Jedna knjiga po id-u (broj). Ako ne postoji, vraća undefined.
async function poId(id) {
  const knjiga = knjige.find(function (k) {
    return k.id === id;
  });
  return knjiga;
}

// Knjige izdate između dvije godine. Ako je granica null, ne gleda se.
async function izPerioda(od, doGodine) {
  return knjige.filter(function (k) {
    if (od !== null && k.godina < od) {
      return false;
    }
    if (doGodine !== null && k.godina > doGodine) {
      return false;
    }
    return true;
  });
}

// Knjige jednog žanra (bez obzira na velika i mala slova)
async function poZanru(zanr) {
  return knjige.filter(function (k) {
    return k.zanr.toLowerCase() === zanr.toLowerCase();
  });
}

// Knjige jednog autora, po imenu autora
async function poAutoru(ime) {
  return knjige.filter(function (k) {
    return k.autor === ime;
  });
}

// Knjiga po slugu naslova, npr. "dervis-i-smrt"
async function poSlugu(slug) {
  return knjige.find(function (k) {
    return slugify(k.naslov, { lower: true, strict: true }) === slug;
  });
}

// Spisak autora bez ponavljanja
async function autori() {
  const rezultat = [];
  knjige.forEach(function (k) {
    if (!rezultat.includes(k.autor)) {
      rezultat.push(k.autor);
    }
  });
  return rezultat;
}

// Broj knjiga po žanru, npr. { roman: 3, novela: 1, balada: 1 }
async function brojPoZanru() {
  const poZanru = {};
  knjige.forEach(function (k) {
    if (poZanru[k.zanr] === undefined) {
      poZanru[k.zanr] = 1;
    } else {
      poZanru[k.zanr] = poZanru[k.zanr] + 1;
    }
  });
  return poZanru;
}

// Nekoliko različitih nasumičnih knjiga
async function nasumicne(broj) {
  const kopija = knjige.slice(); // kopija niza, original ostaje isti
  kopija.sort(function () {
    return Math.random() - 0.5;
  });
  return kopija.slice(0, broj);
}

// Jedna nasumična knjiga
async function nasumicna() {
  const indeks = Math.floor(Math.random() * knjige.length);
  return knjige[indeks];
}

module.exports = {
  sve: sve,
  poId: poId,
  izPerioda: izPerioda,
  poZanru: poZanru,
  poAutoru: poAutoru,
  poSlugu: poSlugu,
  autori: autori,
  brojPoZanru: brojPoZanru,
  nasumicne: nasumicne,
  nasumicna: nasumicna,
};
