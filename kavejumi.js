// Bibliotēkas kavējumu maksa. Autors: iepriekšējais izstrādātājs.
const DIENAS_MAKSA_CENTI = 15;
const MAX_MAKSA_CENTI = 500;
const MAX_STUDENTU_CENTI = 300;

function kavetasDienas(termins, atdots) {
  return Math.max(0, atdots - termins);
}

function maksaCenti(dienas, students = false) {
  let maksa = dienas * DIENAS_MAKSA_CENTI;
  if (students === true) {
    maksa = Math.floor(maksa / 2);
  }
  const maksimums = students === true ? MAX_STUDENTU_CENTI : MAX_MAKSA_CENTI;
  return Math.min(maksa, maksimums);
}

function nedelasDiena(diena, pirmaDiena = 3) {
  return ((pirmaDiena + diena - 1) % 7 + 7) % 7;
}

function topKavetaji(maksas) {
  return [...maksas].sort((a, b) => b - a).slice(0, 3); // bija jāliek nevirs reverse bet sort ab uz ba
}

function formatetEur(centi) {
  // Negatīvai summai saglabā mīnusa zīmi.
  const zime = centi < 0 ? "-" : "";

  // Eiro un centu daļas aprēķina no summas bez zīmes.
  const summa = Math.abs(centi);
  const eiro = Math.floor(summa / 100);

  // Atlikušo centu daļu pieraksta ar diviem cipariem.
  const c = String(summa % 100).padStart(2, "0");

  // Pievieno zīmi: piemēram, -150 centi kļūst par "-1,50 €".
  return `${zime}${eiro},${c} €`;
}

function kopsavilkums(maksas) {
  // Ja maksas nav padotas vai masīvs ir tukšs, kavējumu nav.
  if (!maksas || maksas.length === 0) {
    return "Nav kavējumu";
  }

  // Saskaita visas masīvā esošās maksas centos, sākot ar 0.
  const kopa = maksas.reduce((a, b) => a + b, 0);

  // Atgriež kavējumu skaitu un kopējo summu eiro formātā.
  return `${maksas.length} kavējumi, kopā ${formatetEur(kopa)}`;
}


// Skaita kavētās dienas bez svētdienām un svētkiem.
function kavetasDarbaDienas(termins, atdots, pirmaDiena = 3, svetki = []) {
  // Ja kavējuma nav, atgriež 0.
  if (atdots <= termins) {
    return 0;
  }

  // Izveido svētku kopu bez atkārtojumiem.
  const svetkuDienas = new Set(svetki);
  let skaits = 0;

  // Pārbauda dienas pēc termiņa līdz atdošanai ieskaitot.
  for (let diena = termins + 1; diena <= atdots; diena++) {
    // Ieskaita dienu, ja tā nav svētdiena vai svētki.
    if (nedelasDiena(diena, pirmaDiena) !== 6 && !svetkuDienas.has(diena)) {
      skaits++;
    }
  }

  // Atgriež saskaitītās dienas.
  return skaits;
}

module.exports = {
  kavetasDienas,
  maksaCenti,
  nedelasDiena,
  topKavetaji,
  formatetEur,
  kopsavilkums,
  kavetasDarbaDienas
};
