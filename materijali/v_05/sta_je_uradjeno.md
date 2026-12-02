# V_05 · Šta je urađeno u projektu: MVC

Aplikacija izgleda i radi isto kao poslije V_04. Promijenilo se samo **gdje je koji kod**.

## Tri sloja

| Sloj | Folder | Zadužen za | Ne smije |
|---|---|---|---|
| **Model** | `models/` | podatke: odakle dolaze i kako se traže | znati za `req`, `res` ili HTML |
| **View** | `views/` | izgled stranice | računati, filtrirati, tražiti podatke |
| **Kontroler** | `controllers/` | prima zahtjev, pita model, bira view | znati odakle su podaci (niz ili baza) |

**Ruta** (`routes/`) samo povezuje adresu sa funkcijom kontrolera.

## Put jednog zahtjeva: `GET /knjige/2`

```
browser → app.js → routes/knjige.js → controllers/knjigeController.js (detalji)
        → models/knjiga.js (poId) → views/knjige/detalji.ejs → browser
```

1. `app.js`: adresa počinje sa `/knjige`, pa zahtjev ide u `routes/knjige.js`.
2. `routes/knjige.js`: `/:id` poziva `knjigeController.detalji`.
3. Kontroler čita `req.params.id` i pita model: `await Knjiga.poId(2)`.
4. Model vraća knjigu (ili `undefined`).
5. Kontroler bira view: `knjige/detalji` ili `knjige/nema` sa statusom 404.

## Promjene

| Fajl | Šta se promijenilo |
|---|---|
| `models/knjiga.js` | **novo:** sve funkcije za knjige (`sve`, `poId`, `poZanru`, `brojPoZanru`...) |
| `models/zanimljivost.js` | **novo:** nasumična zanimljivost |
| `controllers/pocetnaController.js` | **novo:** početna stranica |
| `controllers/knjigeController.js` | **novo:** stranice za knjige (lista, statistika, detalji) |
| `controllers/apiKnjigeController.js` | **novo:** JSON API za knjige |
| `routes/index.js`, `routes/knjige.js` | rute su kratke, samo adresa → kontroler |
| `routes/apiKnjige.js` | JSON rute (ranije `routes/knjige.js`) |
| `routes/knjigeStranice.js` | **obrisano**, sada je to `routes/knjige.js` |
| `views/404.ejs` | **novo:** vlastita stranica kada adresa ne postoji |
| `views/greska.ejs` | vlastita stranica za grešku (ranije `error.ejs`) |
| `app.js` | nova imena ruta, 404 i obrada greške |

## Zašto su funkcije modela `async`

U V_06 niz zamjenjujemo bazom. Čitanje iz baze traje, pa funkcije vraćaju **Promise**, a kontroler čeka rezultat sa `await`. Ako su funkcije već sada `async`, kontroleri se u V_06 neće mijenjati, mijenja se samo model.

## `try`, `catch` i `next(greska)`

Svaka funkcija kontrolera je u `try { ... } catch (greska) { next(greska); }`. Ako nešto pukne (npr. baza nije dostupna), greška ide na stranicu za grešku umjesto da server visi.

## 404 i greška

| Situacija | Šta se prikaže | Status |
|---|---|---|
| adresa ne postoji (`/nesto`) | `views/404.ejs` | 404 |
| knjiga ne postoji (`/knjige/99`) | `views/knjige/nema.ejs` | 404 |
| greška u kodu | `views/greska.ejs` | 500 |

## Adrese

Sve adrese su iste kao poslije V_04.

## Pokretanje

```
npm install
npm run dev
```
