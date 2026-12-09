// RUTE: stranice za autore (HTML), na /autori (vidi app.js)
const express = require("express");
const autoriController = require("../controllers/autoriController");

const router = express.Router();

router.get("/", autoriController.lista);
router.get("/:id", autoriController.detalji);

module.exports = router;
