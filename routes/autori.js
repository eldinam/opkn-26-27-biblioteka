// RUTE: stranice za autore (HTML), na /autori (vidi app.js)
// Gledati smiju svi, a dodavati, mijenjati i brisati samo admin.
const express = require("express");
const autoriController = require("../controllers/autoriController");
const { samoAdmin } = require("../middleware/auth");

const router = express.Router();

router.get("/", autoriController.lista);
router.get("/novi", samoAdmin, autoriController.novi); // statična ruta ide iznad /:id
router.post("/", samoAdmin, autoriController.dodaj);

router.get("/:id", autoriController.detalji);
router.get("/:id/izmijeni", samoAdmin, autoriController.urediForma);
router.post("/:id/izmijeni", samoAdmin, autoriController.izmijeni);
router.get("/:id/obrisi", samoAdmin, autoriController.potvrdaBrisanja); // pita
router.post("/:id/obrisi", samoAdmin, autoriController.obrisi); // briše

module.exports = router;
