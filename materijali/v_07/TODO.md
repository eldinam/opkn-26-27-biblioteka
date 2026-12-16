# Zadatak 7: zaduživanje knjiga

Prijavljen korisnik može zadužiti knjigu i vratiti je. Svako vidi samo svoja zaduženja.

| # | Fajl | Šta |
|---|---|---|
| 1 | `db/schema.sql` | tabela `zaduzenja`: ko, koju knjigu, kada je zadužena i kada je vraćena |
| 2 | `models/zaduzenje.js` | model zaduženja |
| 3 | `controllers/zaduzenjaController.js`, `routes/zaduzenja.js`, `app.js` | kontroler i rute, samo za prijavljene |
| 4 | `views/knjige/detalji.ejs` | dugme Zaduži, ili poruka da je knjiga zadužena |
| 5 | `views/zaduzenja/moja.ejs` | stranica „Moja zaduženja“ i link u navigaciji |
| 6 | | dugme Vrati |
| 7 | | knjiga koja je već zadužena ne može se zadužiti ponovo |
| 8 | | korisnik ne može vratiti knjigu koju je zadužio neko drugi |
| 9 (bonus) | | admin stranica sa svim aktivnim zaduženjima |
| 10 (bonus) | | zadužena knjiga se ne može obrisati |

## Šta se provjerava

- gost koji pokuša zadužiti knjigu završi na stranici za prijavu
- zadužena knjiga se pojavi na stranici „Moja zaduženja“, a poslije vraćanja se može ponovo zadužiti
- dva različita korisnika vide različita zaduženja
- pravila 7 i 8 važe i kada se zahtjev pošalje bez dugmeta (npr. iz `.http` fajla)

Rješenje će biti objavljeno nakon roka kao tag `v07`.
