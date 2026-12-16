var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");

// Rute (routes/) pozivaju kontrolere (controllers/), kontroleri pozivaju modele (models/)
const indexRouter = require("./routes/index");
const knjigeRouter = require("./routes/knjige"); // HTML stranice
const apiKnjigeRouter = require("./routes/apiKnjige"); // JSON (API)
const autoriRouter = require("./routes/autori"); // HTML stranice za autore
const apiAutoriRouter = require("./routes/apiAutori"); // JSON (API) za autore

var app = express();

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRouter);
app.use("/knjige", knjigeRouter); // stranice za ljude: HTML
app.use("/api/knjige", apiKnjigeRouter); // podaci za programe: JSON
app.use("/autori", autoriRouter);
app.use("/api/autori", apiAutoriRouter);

// 404: nijedna ruta iznad nije odgovorila na ovu adresu
app.use(function (req, res) {
  res.status(404).render("404", {
    naslov: "Stranica ne postoji",
    adresa: req.originalUrl,
  });
});

// Greška: ovdje stiže sve što kontroler pošalje sa next(greska)
app.use(function (err, req, res, next) {
  const status = err.status || 500;
  let detalji = null;
  if (req.app.get("env") === "development") {
    detalji = err.stack; // detalji samo dok razvijamo, nikad korisniku
  }

  res.status(status).render("greska", {
    naslov: "Greška",
    status: status,
    poruka: err.message,
    detalji: detalji,
  });
});

module.exports = app;
