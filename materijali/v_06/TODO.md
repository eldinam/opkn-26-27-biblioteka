# Zadatak 6: autori u bazi i CRUD za autore

Autori su još u nizu (`data/autori.js`). Prebacite ih u bazu i omogućite dodavanje, izmjenu i brisanje, po istom principu kao knjige.

| # | Fajl | Šta |
|---|---|---|
| 1 | `db/schema.sql` | tabela `autori` |
| 2 | `db/seed.js` | upis autora iz `data/autori.js` |
| 3 | `models/autor.js` | čitanje autora iz baze |
| 4 | `models/autor.js` | dodavanje, izmjena, brisanje i provjera podataka autora |
| 5 | `controllers/autoriController.js`, `routes/autori.js` | forma za novog autora, izmjena i brisanje |
| 6 | `views/autori/` | forma, dugmad Izmijeni i Obriši, link za novog autora |
| 7 | | ne dozvoliti brisanje autora koji ima knjige |
| 8 (bonus) | | JSON API za autore: GET, POST, PUT, DELETE |
| 9 (bonus) | `db/schema.sql`, `db/seed.js`, `models/knjiga.js` | slug knjige kao kolona u bazi; `poSlugu` traži knjigu SQL upitom umjesto u JS-u |

## Šta se provjerava

- `npm run seed` pravi obje tabele bez greške
- lista i detalji autora čitaju se iz baze
- novi autor se pojavi u listi, i ostaje i nakon restarta servera
- prazna forma ili pogrešna godina prikažu poruke uz polja, a uneseno ostaje u formi
- autor koji ima knjige se ne može obrisati
- bonus 9: `/api/knjige/naslov/dervis-i-smrt` radi i za novu knjigu dodanu kroz formu

Rješenje će biti objavljeno nakon roka kao tag `v06`.
