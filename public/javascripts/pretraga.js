// Ovaj kod se izvršava u BROWSERU, a ne na serveru.
// Dok korisnik kuca, traži knjige od JSON API-ja i mijenja samo tabelu. Stranica se ne osvježava.

const forma = document.querySelector("#pretraga");
const tabela = document.querySelector("#knjige");
const ukupno = document.querySelector("#ukupno");
let zadnjiUpit = "";

// Napravi jednu ćeliju tabele. textContent upiše tekst kao tekst, pa se HTML iz podataka ne izvršava.
function celija(tekst) {
  const td = document.createElement("td");
  td.textContent = tekst;
  return td;
}

// Isprazni tabelu i napravi po jedan red za svaku knjigu
function prikazi(knjige) {
  tabela.textContent = "";
  ukupno.textContent = "Pronađeno knjiga: " + knjige.length;

  knjige.forEach(function (knjiga) {
    const link = document.createElement("a");
    link.href = "/knjige/" + knjiga.id;
    link.textContent = knjiga.naslov;

    const naslov = document.createElement("td");
    naslov.appendChild(link);

    const red = document.createElement("tr");
    red.appendChild(naslov);
    red.appendChild(celija(knjiga.autor));
    red.appendChild(celija(knjiga.godina));
    red.appendChild(celija(knjiga.zanr));
    tabela.appendChild(red);
  });
}

async function trazi() {
  // Polja forme pretvori u upit, npr. "trazi=most&autor=1&sort=godina"
  const upit = new URLSearchParams(new FormData(forma)).toString();
  zadnjiUpit = upit;

  try {
    const odgovor = await fetch("/api/knjige?" + upit);
    if (!odgovor.ok) {
      throw new Error("Status " + odgovor.status);
    }
    const knjige = await odgovor.json();

    // Odgovori ne moraju stići redom. Ako je korisnik u međuvremenu nešto dopisao, ovaj je zastario.
    if (upit === zadnjiUpit) {
      prikazi(knjige);
    }
  } catch (greska) {
    ukupno.textContent = "Pretraga trenutno ne radi. Pokušajte ponovo.";
  }
}

// "input" se desi na svako slovo i na svaku promjenu padajuće liste
forma.addEventListener("input", trazi);
