# V_06 · Šta je urađeno u projektu: baza i CRUD

Knjige su sada u SQLite bazi. Mogu se dodavati, mijenjati i brisati, i kroz stranice i kroz JSON API.

## Pokretanje (prvi put)

```
npm install
cp .env.example .env      (Windows cmd: copy .env.example .env)
npm run seed
npm run dev
```

Bez `npm run seed` aplikacija javlja grešku `no such table: knjige`, jer baza još nema tabelu.

## Novi fajlovi

| Fajl | Šta je |
|---|---|
| `db/schema.sql` | šema: koje tabele i kolone postoje |
| `db/db.js` | konekcija na bazu; koriste je samo modeli i seed |
| `db/seed.js` | napravi tabele i upiše početne knjige (`npm run seed`) |
| `.env` | podešavanja (ime fajla baze); **ne ide u Git** |
| `.env.example` | primjer `.env`-a, ide u Git |
| `biblioteka.db` | sama baza; pravi je seed; **ne ide u Git** |
| `views/knjige/forma.ejs` | jedna forma za dodavanje i izmjenu |
| `views/knjige/obrisi.ejs` | stranica „Da li sigurno želite obrisati?“ |
| `materijali/v_06/zahtjevi.http` | primjeri POST, PUT i DELETE zahtjeva |

## Šta se promijenilo

| Fajl | Promjena |
|---|---|
| `models/knjiga.js` | čita i piše u bazu (SQL); nove funkcije `dodaj`, `izmijeni`, `obrisi`, `procitaj`, `provjeri` |
| `controllers/knjigeController.js` | forme: nova, dodaj, izmjena, brisanje |
| `controllers/apiKnjigeController.js` | POST, PUT, DELETE za API |
| `routes/knjige.js`, `routes/apiKnjige.js` | nove rute |
| `views/knjige/lista.ejs`, `detalji.ejs` | dugmad Nova knjiga, Izmijeni, Obriši |
| `data/knjige.js` | koristi ga samo seed |

Kontroleri za čitanje (lista, detalji, statistika) se **nisu promijenili** kada smo prešli na bazu. Promijenio se samo model. Zato smo radili MVC i `async`.

## SQL koji koristimo

| Upit | Šta radi | Gdje |
|---|---|---|
| `CREATE TABLE` | napravi tabelu | `schema.sql` |
| `INSERT INTO ... VALUES (?, ?)` | doda red | `dodaj`, seed |
| `SELECT * FROM knjige WHERE id = ?` | čita redove | `sve`, `poId`... |
| `UPDATE knjige SET ... WHERE id = ?` | izmijeni red | `izmijeni` |
| `DELETE FROM knjige WHERE id = ?` | obriše red | `obrisi` |
| `ORDER BY`, `LIMIT`, `GROUP BY`, `COUNT(*)` | redoslijed, broj redova, grupisanje | `nasumicne`, `brojPoZanru` |

**Upitnik `?`** je mjesto za vrijednost. Vrijednost nikad ne lijepimo u tekst upita, jer bi korisnik mogao poslati dio SQL-a (SQL injection).

## HTTP metode

| Metoda | Značenje | Stranice (HTML) | API (JSON) |
|---|---|---|---|
| **GET** | čitaj | `/knjige`, `/knjige/3`, `/knjige/nova` | `GET /api/knjige/3` |
| **POST** | napravi | `POST /knjige` | `POST /api/knjige` → 201 |
| **PUT** | izmijeni | `POST /knjige/3/izmijeni` | `PUT /api/knjige/3` → 200 |
| **DELETE** | obriši | `GET /knjige/3/obrisi` (pita), `POST /knjige/3/obrisi` (briše) | `DELETE /api/knjige/3` → 204 |

HTML forma zna samo GET i POST. Zato stranice izmjenu i brisanje šalju POST-om na posebnu adresu. API koristi prave metode, a adresa je ista (`/api/knjige/3`).

## Forma

- `GET /knjige/nova` prikaže praznu formu, a forma šalje `POST /knjige`.
- Podaci iz forme stižu u `req.body` (atribut `name` na polju je ime ključa).
- Greška u podacima: ista forma ponovo, sa porukama uz polja i unesenim vrijednostima (status 400).
- Sve u redu: **redirect** na stranicu knjige. Bez redirecta bi osvježavanje stranice ponovo poslalo formu i dodalo istu knjigu dva puta.

## Validacija

`Knjiga.provjeri()` provjerava podatke **na serveru**. Provjera u browseru (`required`) nije dovoljna, jer se zahtjev može poslati i bez forme (npr. iz `zahtjevi.http`).

## Pregled baze

U VS Code-u ekstenzija **SQLite Viewer** (autor Florian Klampfer): klik na `biblioteka.db` prikaže tabele i redove.
