# OPKN · Biblioteka

Projekat sa vježbi iz predmeta **Odabrana poglavlja kompjuterskih nauka**, PMF Sarajevo, 2026/2027.
Kroz semestar gradimo web aplikaciju za biblioteku u Node.js-u sa Express-om i EJS-om.

## Pokretanje

```bash
npm install
cp .env.example .env    # Windows (cmd): copy .env.example .env
npm run seed
npm run dev
```

Aplikacija radi na http://localhost:3000. `npm run dev` restartuje server kada sačuvate fajl.

`npm run seed` pravi SQLite bazu (`biblioteka.db`) i puni je početnim podacima. Pokrenite ga ponovo kad god želite vratiti bazu na početno stanje, i obavezno kad se promijeni `db/schema.sql`.

Test nalozi (admin i član) su u `data/korisnici.js`.

## Stanje po sedmicama

Nakon roka za zadatak, kod sa rješenjem dobije tag (`v01`, `v02`, `v03`, `v04_v05`, ...). Taj tag je polazna tačka za sljedeće vježbe.

Spisak svih tagova: kartica **Tags** na GitHub-u. Materijali za svaku sedmicu su u folderu `materijali/`.

## Ako vam projekat ne radi ili ste propustili termin

1. Na GitHub-u: **Tags**, izaberite posljednji tag, **Download ZIP**
2. Raspakujte, otvorite folder u VS Code-u
3. Uradite korake iz dijela **Pokretanje** (paketi, `.env`, seed, server)

Sa Git-om:

```bash
git clone https://github.com/eldinam/opkn-26-27-biblioteka.git
cd opkn-26-27-biblioteka
git switch -c moj-rad v06    # ili noviji tag
npm install
```

## Sedmice

| Sedmica | Tema |
|---|---|
| V_01 | Kako radi web i prvi Node.js projekat |
| V_02 | Struktura projekta i moduli |
| V_03 | Rute |
| V_04 | EJS šabloni i dijelovi stranice (dva termina) |
| V_05 | MVC: ko je za šta zadužen u kodu |
| V_06 | Baza podataka i CRUD |
| V_07 | Login: autentifikacija i autorizacija |
| V_08 | Veze među tabelama, pretraga i filteri |
| V_09 | Upload slika i fetch iz browsera |
| V_10 | Konsultacije i ponavljanje |
| V_15 | Odbrana projekata |
