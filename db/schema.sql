-- Šema baze: koje tabele postoje i koje kolone imaju.
-- Pokreće je seed skripta (npm run seed). Brisanje i ponovno pravljenje tabela znači da seed uvijek počinje od nule.

DROP TABLE IF EXISTS knjige;
DROP TABLE IF EXISTS autori;
DROP TABLE IF EXISTS korisnici;

CREATE TABLE knjige (
  id INTEGER PRIMARY KEY AUTOINCREMENT,  -- primarni ključ: baza sama dodjeljuje 1, 2, 3...
  naslov TEXT NOT NULL,                  -- NOT NULL: kolona ne smije biti prazna
  slug TEXT NOT NULL UNIQUE,             -- UNIQUE: dvije knjige ne mogu imati isti slug
  autor TEXT NOT NULL,
  godina INTEGER,
  zanr TEXT
);

CREATE TABLE autori (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ime TEXT NOT NULL,
  rodjen INTEGER NOT NULL,
  umro INTEGER,                          -- bez NOT NULL: prazno (NULL) ako je autor živ
  opis TEXT
);

CREATE TABLE korisnici (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ime TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,            -- po emailu se korisnik prijavljuje
  lozinka_hash TEXT NOT NULL,            -- hash, nikad prava lozinka
  uloga TEXT NOT NULL                    -- 'clan' ili 'admin'
);
