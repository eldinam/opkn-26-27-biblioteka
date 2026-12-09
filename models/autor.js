// MODEL: autori
// Jedino mjesto koje zna odakle dolaze podaci o autorima.
const autori = require("../data/autori");

// Svi autori
async function svi() {
  return autori;
}

// Jedan autor po id-u (broj). Ako ne postoji, vraća undefined.
async function poId(id) {
  const autor = autori.find(function (a) {
    return a.id === id;
  });
  return autor;
}

module.exports = {
  svi: svi,
  poId: poId,
};
