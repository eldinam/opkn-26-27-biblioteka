# V_08 · Šta je urađeno u projektu: veze, pretraga i fetch

Knjiga je povezana sa autorom iz tabele `autori`. Lista knjiga ima pretragu, filter po autoru i sortiranje, a rezultati se mijenjaju dok kucate.

## Pokretanje poslije preuzimanja

1. `npm install`
2. `npm run seed` (promijenila se šema)
3. `npm run dev`

## Zašto veza

| Prije | Sada |
|---|---|
| knjiga čuva tekst `"Ivo Andrić"` | knjiga čuva `autor_id = 1` |
| ime je upisano u svakoj knjizi | ime je na jednom mjestu, u tabeli `autori` |
| može se upisati autor koji ne postoji | baza to ne dozvoljava |

`autor_id INTEGER REFERENCES autori(id)` je **strani ključ**: vrijednost mora biti id postojećeg autora, ili `NULL`.

## JOIN

```sql
SELECT knjige.*, autori.ime
FROM knjige
LEFT JOIN autori ON knjige.autor_id = autori.id
```

| | Šta vrati |
|---|---|
| `JOIN` | samo knjige koje imaju autora |
| `LEFT JOIN` | sve knjige; ako nema autora, ime je `NULL` |

Hasanaginica nema poznatog autora. Sa običnim `JOIN` bi nestala iz liste.

## Vrste veza

| Veza | Primjer | Kako se pravi |
|---|---|---|
| jedan prema više | jedan autor, više knjiga | `autor_id` u tabeli `knjige` |
| više prema više | korisnik zaduži više knjiga, a knjigu vremenom zaduži više korisnika | vezna tabela `zaduzenja` sa `korisnik_id` i `knjiga_id` |

## Pretraga, filteri i sortiranje

Forma ima `method="GET"`, pa izbor ide u adresu: `/knjige?trazi=avlija&autor=1&sort=godina`. Takva adresa se može sačuvati ili poslati nekome.

Upit se gradi u `Knjiga.pretrazi`, samo od filtera koji su izabrani:
- vrijednosti idu kao `?`, kao i do sada
- `LIKE '%most%'` nađe „most“ bilo gdje u tekstu
- kolona za `ORDER BY` ne može biti `?`, pa korisnikov izbor samo poredimo (`if`), a kolonu pišemo sami

## fetch: server zovemo iz browsera

`public/javascripts/pretraga.js` se izvršava **u browseru**.

```
kucanje → fetch("/api/knjige?trazi=...") → JSON → nova tabela
```

| | Obična forma | fetch |
|---|---|---|
| server vraća | cijelu HTML stranicu | samo podatke (JSON) |
| browser | učita novu stranicu | promijeni dio postojeće |
| ko pravi HTML | EJS na serveru | JavaScript u browseru |

Oba načina koriste isti model. Ako JavaScript ne radi, dugme **Traži** i dalje radi.

Podatke u stranicu upisujemo sa `textContent`, a ne `innerHTML`, da se HTML iz podataka ne bi izvršio.

## Promjene

| Fajl | Šta se promijenilo |
|---|---|
| `db/schema.sql`, `db/seed.js`, `data/knjige.js` | `autor_id` umjesto teksta, autori se upisuju prije knjiga, tri nove knjige |
| `models/knjiga.js` | `LEFT JOIN`, `procitajFiltere`, `pretrazi` |
| `models/zaduzenje.js` | `JOIN` umjesto posebnog upita za svaku knjigu |
| `models/autor.js` | ime se mijenja samo na jednom mjestu |
| `controllers/knjigeController.js`, `apiKnjigeController.js` | filteri iz `req.query` |
| `views/knjige/lista.ejs` | forma za pretragu |
| `views/knjige/forma.ejs` | autor se bira iz liste |
| `public/javascripts/pretraga.js` | **novo:** pretraga dok kucate |

Kod slanja knjige kroz API sada ide `autor_id`, a ne `autor`. Primjer je u `zahtjevi.http`.
