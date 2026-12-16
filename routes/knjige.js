// RUTE: stranice za knjige (HTML), na /knjige (vidi app.js)
// HTML forma zna samo GET i POST, zato izmjenu i brisanje šaljemo POST-om na posebnu adresu.
const express = require("express");
const knjigeController = require("../controllers/knjigeController");

const router = express.Router();

router.get("/", knjigeController.lista);
router.get("/statistika", knjigeController.statistika); // statične rute idu iznad /:id
router.get("/nova", knjigeController.nova); // forma za novu knjigu
router.post("/", knjigeController.dodaj); // forma šalje ovdje

router.get("/:id", knjigeController.detalji);
router.get("/:id/izmijeni", knjigeController.urediForma);
router.post("/:id/izmijeni", knjigeController.izmijeni);
router.get("/:id/obrisi", knjigeController.potvrdaBrisanja); // pita
router.post("/:id/obrisi", knjigeController.obrisi); // briše

module.exports = router;
