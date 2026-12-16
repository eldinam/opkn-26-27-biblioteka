// RUTE: JSON API za autore, na /api/autori (vidi app.js)
const express = require("express");
const apiAutoriController = require("../controllers/apiAutoriController");

const router = express.Router();

router.get("/", apiAutoriController.svi);
router.get("/:id", apiAutoriController.poId);
router.post("/", apiAutoriController.dodaj);
router.put("/:id", apiAutoriController.izmijeni);
router.delete("/:id", apiAutoriController.obrisi);

module.exports = router;
