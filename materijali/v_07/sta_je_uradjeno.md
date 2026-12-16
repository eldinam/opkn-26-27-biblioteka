# V_07 · Šta je urađeno u projektu: login

Korisnici se mogu registrovati, prijaviti i odjaviti. Knjige i autore gledaju svi, a mijenja ih samo admin.

## Pokretanje poslije preuzimanja

1. `npm install` (novi paketi `express-session` i `bcrypt`)
2. u svoj `.env` prepišite red `TAJNA_SESIJE` iz `.env.example` i upišite neki dugačak tekst
3. `npm run seed` (nova tabela `korisnici`)
4. `npm run dev`

Test nalozi su u `data/korisnici.js`.

## Dva pojma

| Pojam | Pitanje | Gdje u kodu |
|---|---|---|
| **autentifikacija** | ko si? | prijava, sesija, `ucitajKorisnika` |
| **autorizacija** | šta smiješ? | `samoPrijavljeni`, `samoAdmin`, `samoAdminApi` |

## Novi fajlovi

| Fajl | Šta je |
|---|---|
| `models/korisnik.js` | korisnici u bazi, hashiranje i provjera lozinke |
| `controllers/korisniciController.js` | registracija, prijava, odjava, profil |
| `routes/korisnici.js` | adrese `/registracija`, `/prijava`, `/odjava`, `/profil` |
| `middleware/auth.js` | ko je korisnik i šta smije |
| `views/korisnici/` | forme za registraciju i prijavu, profil |
| `views/zabranjeno.ejs` | stranica „Nemate pristup“ (403) |
| `data/korisnici.js` | test nalozi za seed |
| `materijali/v_07/zahtjevi.http` | prijava i zaštićeni API |

## Šta se promijenilo

| Fajl | Promjena |
|---|---|
| `db/schema.sql`, `db/seed.js` | tabela `korisnici` i test nalozi |
| `app.js` | sesija i `ucitajKorisnika`, prije ruta |
| `routes/knjige.js`, `routes/autori.js` i API rute | middleware ispred dodavanja, izmjene i brisanja |
| `views/partials/zaglavlje.ejs` | Prijava i Registracija, ili ime korisnika i Odjava |
| liste i detalji knjiga i autora | dugmad vidi samo admin |
| početna stranica | radi i kada nema nijedne knjige |

## Kako server pamti korisnika

HTTP ne pamti ništa: svaki zahtjev je za server novi. Zato koristimo sesiju.

1. Korisnik pošalje email i lozinku (`POST /prijava`).
2. Server provjeri lozinku i napravi **sesiju**. U njoj je `korisnikId`.
3. Browser dobije **kolačić** sa id-om sesije i šalje ga uz svaki sljedeći zahtjev.
4. Server po kolačiću nađe sesiju, pa zna ko je korisnik.

| U kolačiću (browser) | U sesiji (server) |
|---|---|
| id sesije i potpis | `korisnikId` |

Sesije su u memoriji servera. Kada se server restartuje, svi su odjavljeni.

## Put zaštićenog zahtjeva

```
GET /knjige/nova
  → session            (nađe sesiju po kolačiću)
  → ucitajKorisnika    (req.korisnik = korisnik iz baze, ili null)
  → samoAdmin          (nije admin? zahtjev staje ovdje)
  → knjigeController.nova
```

Middleware poziva `next()` kada zahtjev smije dalje. Bez `next()` kontroler se ne izvrši.

## Lozinke

- U bazi je samo **hash** (`bcrypt`), nikad lozinka. Iz hasha se lozinka ne može vratiti.
- Pri prijavi `bcrypt.compare` provjeri da li upisana lozinka odgovara hashu.
- Dva korisnika sa istom lozinkom imaju različit hash, jer bcrypt doda slučajni dio (salt).

## Statusi

| Status | Značenje |
|---|---|
| 302 | preusmjerenje, npr. gost sa zaštićene stranice ide na `/prijava` |
| 401 | server ne zna ko si |
| 403 | server zna ko si, ali ne smiješ |

## Skriveno dugme nije zaštita

Dugmad u viewovima krijemo radi izgleda. Adresu `/knjige/nova` svako može upisati ručno, a zahtjev se može poslati i bez browsera. Zato se pravo provjerava **na serveru**.
