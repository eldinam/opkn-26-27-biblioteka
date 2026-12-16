// RUTE: JSON API za autore, na /api/autori (vidi app.js)
const express = require("express");
const apiAutoriController = require("../controllers/apiAutoriController");
const { samoAdminApi } = require("../middleware/auth");

const router = express.Router();

router.get("/", apiAutoriController.svi);
router.get("/:id", apiAutoriController.poId);
router.post("/", samoAdminApi, apiAutoriController.dodaj);
router.put("/:id", samoAdminApi, apiAutoriController.izmijeni);
router.delete("/:id", samoAdminApi, apiAutoriController.obrisi);

module.exports = router;
