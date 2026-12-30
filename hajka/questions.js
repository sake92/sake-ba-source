// question: pitanje, answer: odgovor koji se prikazuje, also: šta se još priznaje (npr. samo prezime).
// Kvačice, velika slova i sitne greške se tolerišu, a brojevi moraju biti tačni.
export const QUESTIONS = [
  { question: "Koji je glavni grad Bosne i Hercegovine?", answer: "Sarajevo" },
  { question: "Preko koje rijeke prelazi Stari most u Mostaru?", answer: "Neretva" },
  { question: "Koje jelo od mljevenog mesa se služi u somunu s lukom?", answer: "Ćevapi", also: ["Ćevape", "Ćevapčići"] },
  { question: "Ko je napisao roman „Na Drini ćuprija”?", answer: "Ivo Andrić", also: ["Andrić"] },
  { question: "Koje godine su održane Zimske olimpijske igre u Sarajevu?", answer: "1984.", also: ["84", "osamdeset četvrte", "osamdeset četiri"] },
  { question: "Ko je najbolji strijelac fudbalske reprezentacije BiH?", answer: "Edin Džeko", also: ["Džeko"] },
  { question: "U kojem gradu se Pliva vodopadom ulijeva u Vrbas?", answer: "Jajce" },
  { question: "Ko je režirao film „Ničija zemlja”, dobitnik Oscara?", answer: "Danis Tanović", also: ["Tanović"] },
  { question: "Koji pjevač je predstavljao BiH na Eurosongu 2011. s pjesmom „Love in Rewind”?", answer: "Dino Merlin", also: ["Merlin"] },
  { question: "Koji je najviši vrh Bosne i Hercegovine?", answer: "Maglić" },
];

// Poruka na kraju: uzima se prva čiji "from" rezultat dostiže.
export const VERDICTS = [
  { from: 10, title: "Ovo je za desetku ćevapa!", text: "Velika lepina, ekstra luk, i jogurt pride." },
  { from: 9, title: "Svaka čast!", text: "Osvajaš sedmicu u cijeloj lepini. Malo je falilo za desetku." },
  { from: 7, title: "Dobro je, dobro!", text: "Osvajaš sedmicu u cijeloj lepini." },
  { from: 5, title: "Može to i bolje", text: "Osvajaš peticu u pola lepine." },
  { from: 0, title: "Jedan ćevap", text: "Tek da potpodiš želudac. Hajde još jednom!" },
];
export const verdict = score => VERDICTS.find(v => score >= v.from);

export const accepted = q => [q.answer, ...(q.also ?? [])];
