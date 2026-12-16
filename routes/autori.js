// RUTE: stranice za autore (HTML), na /autori (vidi app.js)
const express = require("express");
const autoriController = require("../controllers/autoriController");

const router = express.Router();

router.get("/", autoriController.lista);
router.get("/novi", autoriController.novi); // statična ruta ide iznad /:id
router.post("/", autoriController.dodaj);

router.get("/:id", autoriController.detalji);
router.get("/:id/izmijeni", autoriController.urediForma);
router.post("/:id/izmijeni", autoriController.izmijeni);
router.get("/:id/obrisi", autoriController.potvrdaBrisanja); // pita
router.post("/:id/obrisi", autoriController.obrisi); // briše

module.exports = router;
