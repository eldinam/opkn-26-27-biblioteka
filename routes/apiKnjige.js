// RUTE: JSON API za knjige, na /api/knjige (vidi app.js)
const express = require("express");
const apiKnjigeController = require("../controllers/apiKnjigeController");

const router = express.Router();

router.get("/", apiKnjigeController.sve);
router.get("/broj", apiKnjigeController.broj);
router.get("/nasumicna", apiKnjigeController.nasumicna);
router.get("/nasumicna/:broj", apiKnjigeController.nasumicne);
router.get("/autori", apiKnjigeController.autori);
router.get("/statistika", apiKnjigeController.statistika);
router.get("/zanr/:zanr", apiKnjigeController.poZanru);
router.get("/naslov/:slug", apiKnjigeController.poSlugu);
router.get("/:id", apiKnjigeController.poId); // dinamička ruta je posljednja

// Ista adresa, druga HTTP metoda = druga akcija (REST)
router.post("/", apiKnjigeController.dodaj); // napravi
router.put("/:id", apiKnjigeController.izmijeni); // izmijeni
router.delete("/:id", apiKnjigeController.obrisi); // obriši

module.exports = router;
