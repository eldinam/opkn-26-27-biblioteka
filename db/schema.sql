-- Šema baze: koje tabele postoje i koje kolone imaju.
-- Pokreće je seed skripta (npm run seed). Brisanje i ponovno pravljenje tabele znači da seed uvijek počinje od nule.

DROP TABLE IF EXISTS knjige;

CREATE TABLE knjige (
  id INTEGER PRIMARY KEY AUTOINCREMENT,  -- primarni ključ: baza sama dodjeljuje 1, 2, 3...
  naslov TEXT NOT NULL,                  -- NOT NULL: kolona ne smije biti prazna
  autor TEXT NOT NULL,
  godina INTEGER,
  zanr TEXT
);
