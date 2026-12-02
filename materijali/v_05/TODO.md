# Zadatak 5: autori u MVC strukturi

Do sada autor postoji samo kao tekst u knjizi. Napravite autore kao poseban dio aplikacije, po istom principu kao knjige.

| # | Fajl | Šta |
|---|---|---|
| 1 | `data/autori.js` | niz autora: id, ime, godina rođenja, godina smrti (ako postoji), kratak opis |
| 2 | `models/autor.js` | model autora |
| 3 | `controllers/autoriController.js` | kontroler za stranice autora |
| 4 | `routes/autori.js` i `app.js` | rute na `/autori` |
| 5 | `views/autori/lista.ejs` | stranica sa svim autorima |
| 6 | `views/autori/detalji.ejs` | stranica jednog autora sa spiskom njegovih knjiga |
| 7 | `views/partials/zaglavlje.ejs` | link „Autori“ u navigaciji |
| 8 (bonus) | | stranica za autora koji ne postoji, sa statusom 404 |

## Šta se provjerava

- `npm run dev` radi bez greške
- `/autori` prikazuje sve autore
- `/autori/1` prikazuje autora i njegove knjige
- stranice za knjige i `/api/knjige/...` rade kao i prije
- kontroler ne čita `data/` direktno, nego samo preko modela

Rješenje će biti objavljeno nakon roka kao tag `v05`.
