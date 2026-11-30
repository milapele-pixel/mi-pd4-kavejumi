// Bibliotēkas kavējumu maksa. Autors: iepriekšējais izstrādātājs.
const DIENAS_MAKSA_CENTI = 15;
const MAX_MAKSA_CENTI = 500;

function kavetasDienas(termins, atdots) {
  return Math.max(0, atdots - termins);
}

function maksaCenti(dienas, students = false) {
  let maksa = dienas * DIENAS_MAKSA_CENTI;
  if (students) {
    maksa = Math.floor(maksa / 2); //Bija math.round, bet vajadzīgs apaļot uz leju
  }
  return Math.min(maksa, MAX_MAKSA_CENTI);
}

function nedelasDiena(diena, pirmaDiena = 3) {
  return ((pirmaDiena + diena - 1) % 7 + 7) % 7;
}

function topKavetaji(maksas) {
  return [...maksas].sort((a, b) => b - a).slice(0, 3); // bija jāliek nevirs reverse bet sort ab uz ba
}

function formatetEur(centi) {
  const eiro = Math.floor(centi / 100);
  const c = String(centi % 100).padStart(2, "0");
  return `${eiro},${c} €`;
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

module.exports = { kavetasDienas, maksaCenti, nedelasDiena, topKavetaji, formatetEur, kopsavilkums };
