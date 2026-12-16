// RUTE: registracija, prijava, odjava i profil
const express = require("express");
const korisniciController = require("../controllers/korisniciController");
const { samoPrijavljeni } = require("../middleware/auth");

const router = express.Router();

router.get("/registracija", korisniciController.registracijaForma);
router.post("/registracija", korisniciController.registracija);

router.get("/prijava", korisniciController.prijavaForma);
router.post("/prijava", korisniciController.prijava);

router.post("/odjava", korisniciController.odjava); // POST, jer mijenja stanje (briše sesiju)

// Middleware stoji između adrese i kontrolera
router.get("/profil", samoPrijavljeni, korisniciController.profil);

module.exports = router;
