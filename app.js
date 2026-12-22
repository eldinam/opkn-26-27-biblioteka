require("dotenv").config({ quiet: true }); // učita .env prije svega ostalog
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
const session = require("express-session");
const { ucitajKorisnika } = require("./middleware/auth");

// Rute (routes/) pozivaju kontrolere (controllers/), kontroleri pozivaju modele (models/)
const indexRouter = require("./routes/index");
const knjigeRouter = require("./routes/knjige"); // HTML stranice
const apiKnjigeRouter = require("./routes/apiKnjige"); // JSON (API)
const korisniciRouter = require("./routes/korisnici"); // prijava, registracija, odjava
const autoriRouter = require("./routes/autori"); // HTML stranice za autore
const apiAutoriRouter = require("./routes/apiAutori"); // JSON (API) za autore
const zaduzenjaRouter = require("./routes/zaduzenja"); // zaduživanje knjiga

// Bez tajne sesije nisu sigurne, pa aplikacija ne smije ni krenuti
if (!process.env.TAJNA_SESIJE) {
  throw new Error("U .env nedostaje TAJNA_SESIJE. Prepišite taj red iz .env.example.");
}

var app = express();

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// Sesija: browser čuva samo id sesije u kolačiću, a podaci ostaju na serveru
app.use(
  session({
    secret: process.env.TAJNA_SESIJE, // potpisuje kolačić, da ga niko ne može izmijeniti
    resave: false, // ne snimaj sesiju ako se nije promijenila
    saveUninitialized: false, // ne pravi kolačić dok se neko ne prijavi
    cookie: {
      httpOnly: true, // JavaScript u browseru ne može pročitati kolačić
      sameSite: "lax", // tuđa stranica ne može slati POST sa našim kolačićem
      maxAge: 1000 * 60 * 60 * 8, // 8 sati, u milisekundama
    },
  })
);
app.use(ucitajKorisnika); // poslije sesije, a prije ruta

app.use("/", indexRouter);
app.use("/", korisniciRouter); // /prijava, /registracija, /odjava, /profil
app.use("/knjige", knjigeRouter); // stranice za ljude: HTML
app.use("/api/knjige", apiKnjigeRouter); // podaci za programe: JSON
app.use("/autori", autoriRouter);
app.use("/api/autori", apiAutoriRouter);
app.use("/zaduzenja", zaduzenjaRouter);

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
