// RUTE: početna stranica
// Ruta samo povezuje adresu sa funkcijom kontrolera. Nema logike ni podataka.
const express = require("express");
const pocetnaController = require("../controllers/pocetnaController");

const router = express.Router();

router.get("/", pocetnaController.pocetna);

module.exports = router;
