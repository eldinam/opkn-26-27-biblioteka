// RUTE: stranice za knjige (HTML), na /knjige (vidi app.js)
const express = require("express");
const knjigeController = require("../controllers/knjigeController");

const router = express.Router();

router.get("/", knjigeController.lista);
router.get("/statistika", knjigeController.statistika); // statične rute idu iznad /:id
router.get("/:id", knjigeController.detalji);

module.exports = router;
