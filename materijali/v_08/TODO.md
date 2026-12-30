# Zadatak 8: žanrovi

Žanr je još običan tekst u knjizi. Jedna knjiga može imati više žanrova, a jedan žanr ima više knjiga.

| # | Fajl | Šta |
|---|---|---|
| 1 | `db/schema.sql` | tabela `zanrovi` i vezna tabela `knjige_zanrovi` |
| 2 | `db/seed.js`, `data/` | početni žanrovi i njihove veze sa knjigama |
| 3 | `models/zanr.js` | svi žanrovi, žanrovi jedne knjige |
| 4 | `views/knjige/detalji.ejs` | svi žanrovi knjige na njenoj stranici |
| 5 | `views/knjige/lista.ejs`, `models/knjiga.js` | filter po žanru, zajedno sa postojećim filterima |
| 6 | `views/knjige/forma.ejs` | izbor više žanrova pri dodavanju i izmjeni knjige |
| 7 (bonus) | `public/javascripts/` | brisanje knjige preko `fetch`, bez osvježavanja stranice |
| 8 (bonus) | | statistika po žanru iz novih tabela |

## Šta se provjerava

- `npm run seed` radi više puta zaredom bez greške
- knjiga sa dva žanra pojavi se u filteru za oba
- filter po žanru radi i dok se kuca u pretragu
- poslije izmjene knjige ostaju samo žanrovi koji su izabrani

Rješenje će biti objavljeno nakon roka kao tag `v08`.
