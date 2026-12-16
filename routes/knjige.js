// RUTE: stranice za knjige (HTML), na /knjige (vidi app.js)
// HTML forma zna samo GET i POST, zato izmjenu i brisanje šaljemo POST-om na posebnu adresu.
// Gledati smiju svi, a dodavati, mijenjati i brisati samo admin.
const express = require("express");
const knjigeController = require("../controllers/knjigeController");
const { samoAdmin } = require("../middleware/auth");

const router = express.Router();

router.get("/", knjigeController.lista);
router.get("/statistika", knjigeController.statistika); // statične rute idu iznad /:id
router.get("/nova", samoAdmin, knjigeController.nova); // forma za novu knjigu
router.post("/", samoAdmin, knjigeController.dodaj); // forma šalje ovdje

router.get("/:id", knjigeController.detalji);
router.get("/:id/izmijeni", samoAdmin, knjigeController.urediForma);
router.post("/:id/izmijeni", samoAdmin, knjigeController.izmijeni);
router.get("/:id/obrisi", samoAdmin, knjigeController.potvrdaBrisanja); // pita
router.post("/:id/obrisi", samoAdmin, knjigeController.obrisi); // briše

module.exports = router;
