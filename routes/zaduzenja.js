// RUTE: zaduživanje knjiga, na /zaduzenja (vidi app.js)
const express = require("express");
const zaduzenjaController = require("../controllers/zaduzenjaController");
const { samoPrijavljeni, samoAdmin } = require("../middleware/auth");

const router = express.Router();

router.get("/moja", samoPrijavljeni, zaduzenjaController.moja);
router.get("/aktivna", samoAdmin, zaduzenjaController.aktivna);
router.post("/", samoPrijavljeni, zaduzenjaController.zaduzi);
router.post("/:id/vrati", samoPrijavljeni, zaduzenjaController.vrati);

module.exports = router;
