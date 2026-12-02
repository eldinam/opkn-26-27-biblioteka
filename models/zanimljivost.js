// MODEL: zanimljivosti
const zanimljivosti = require("../data/zanimljivosti");

// Jedna nasumična zanimljivost
async function nasumicna() {
  const indeks = Math.floor(Math.random() * zanimljivosti.length);
  return zanimljivosti[indeks];
}

module.exports = {
  nasumicna: nasumicna,
};
