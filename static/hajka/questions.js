// question: pitanje, answer: odgovor koji se prikazuje, also: šta se još priznaje (prezime, izgovor, padež).
// Kvačice, velika slova i sitne greške se tolerišu, a brojevi moraju biti tačni.
// Partija ima 10 pitanja: iz odabrane kategorije, ili po jedno iz svake.
export const CATEGORIES = {
  "🇧🇦 Bosna i Hercegovina": [
    { question: "Koji je glavni grad Bosne i Hercegovine?", answer: "Sarajevo" },
    { question: "Preko koje rijeke prelazi Stari most u Mostaru?", answer: "Neretva" },
    { question: "U kojem gradu se Pliva vodopadom ulijeva u Vrbas?", answer: "Jajce" },
    { question: "Koji je najviši vrh Bosne i Hercegovine?", answer: "Maglić" },
    { question: "Koji grad u BiH izlazi na more?", answer: "Neum" },
    { question: "Koja rijeka protiče kroz centar Sarajeva?", answer: "Miljacka" },
    { question: "U kojem gradu je tvrđava Kastel, na obali Vrbasa?", answer: "Banja Luka", also: ["Banjoj Luci"] },
    { question: "U kojem gradu su Panonska jezera, slana jezera u centru grada?", answer: "Tuzla" },
    { question: "Koja rijeka čini veći dio granice između BiH i Srbije?", answer: "Drina" },
    { question: "Kod kojeg grada je brdo Visočica, poznato po priči o piramidama?", answer: "Visoko" },
    { question: "Koja rijeka teče ispod Sanskog Mosta?", answer: "Sana" },
  ],
  "🌍 Svijet": [
    { question: "Koji je glavni grad Australije?", answer: "Canberra", also: ["Kanbera"] },
    { question: "Koja je najduža rijeka u Evropi?", answer: "Volga" },
    { question: "Koji je najveći okean na svijetu?", answer: "Tihi okean", also: ["Pacifik", "Tihi", "Pacifički okean"] },
    { question: "U kojem gradu je Ajfelov toranj?", answer: "Pariz" },
    { question: "Koja je država najveća na svijetu po površini?", answer: "Rusija", also: ["Ruska Federacija"] },
    { question: "Koji je najviši vrh na svijetu?", answer: "Mount Everest", also: ["Everest", "Mont Everest"] },
    { question: "Koja evropska država ima oblik čizme?", answer: "Italija" },
    { question: "Koji je glavni grad Turske?", answer: "Ankara" },
    { question: "Na kojem kontinentu je pustinja Sahara?", answer: "Afrika", also: ["Africi"] },
    { question: "Koji je glavni grad Japana?", answer: "Tokio" },
  ],
  "🏰 Historija": [
    { question: "Ko je 1914. u Sarajevu ubio Franza Ferdinanda?", answer: "Gavrilo Princip", also: ["Princip"] },
    { question: "Koje godine su održane Zimske olimpijske igre u Sarajevu?", answer: "1984.", also: ["84", "osamdeset četvrte", "osamdeset četiri"] },
    { question: "Ko je bio prvi kralj Bosne?", answer: "Tvrtko Kotromanić", also: ["Tvrtko"] },
    { question: "Koje godine je počeo Drugi svjetski rat?", answer: "1939.", also: ["39", "trideset devete", "trideset devet"] },
    { question: "Ko je bio doživotni predsjednik Jugoslavije?", answer: "Josip Broz Tito", also: ["Tito", "Josip Broz"] },
    { question: "Koje godine je pao Berlinski zid?", answer: "1989.", also: ["89", "osamdeset devete", "osamdeset devet"] },
    { question: "Koje carstvo je osvojilo Bosnu 1463. godine?", answer: "Osmansko carstvo", also: ["Osmansko", "Osmanlijsko", "Tursko carstvo", "Tursko", "Osmanlije", "Turci"] },
    { question: "Koje godine je potpisan Dejtonski mirovni sporazum?", answer: "1995.", also: ["95", "devedeset pete", "devedeset pet"] },
    { question: "Ko je prvi čovjek koji je hodao po Mjesecu?", answer: "Neil Armstrong", also: ["Armstrong", "Nil Armstrong"] },
    { question: "Kako se zvao brod koji je 1912. potonuo nakon udara u ledeni brijeg?", answer: "Titanic", also: ["Titanik"] },
  ],
  "⚽ Sport": [
    { question: "Ko je najbolji strijelac fudbalske reprezentacije BiH?", answer: "Edin Džeko", also: ["Džeko"] },
    { question: "Koliko igrača jednog fudbalskog tima počinje utakmicu na terenu?", answer: "11", also: ["jedanaest"] },
    { question: "Iz kojeg grada je fudbalski klub Velež?", answer: "Mostar" },
    { question: "Koji sport igra Novak Đoković?", answer: "Tenis" },
    { question: "Koja država je osvojila najviše svjetskih prvenstava u fudbalu?", answer: "Brazil" },
    { question: "Koliko minuta traje fudbalska utakmica bez produžetaka?", answer: "90", also: ["devedeset"] },
    { question: "Koji košarkaš iz BiH je u NBA ligi igrao za Portland i Phoenix?", answer: "Jusuf Nurkić", also: ["Nurkić"] },
    { question: "Koji fudbalski klub igra na stadionu Grbavica?", answer: "Željezničar", also: ["Željo"] },
    { question: "Koji je nadimak fudbalske reprezentacije BiH?", answer: "Zmajevi" },
    { question: "Na kojoj planini su 1984. održane ženske trke u alpskom skijanju?", answer: "Jahorina" },
  ],
  "🎵 Muzika": [
    { question: "Koji pjevač je predstavljao BiH na Eurosongu 2011. s pjesmom „Love in Rewind”?", answer: "Dino Merlin", also: ["Merlin"] },
    { question: "Koju grupu je osnovao Goran Bregović?", answer: "Bijelo dugme", also: ["Dugme"] },
    { question: "Kako se zove tradicionalna bosanska ljubavna pjesma?", answer: "Sevdalinka", also: ["Sevdah"] },
    { question: "Ko je otpjevao „Miljacku” i „Prvi poljubac”?", answer: "Halid Bešlić", also: ["Bešlić", "Halid"] },
    { question: "Koga zovu kraljem popa?", answer: "Michael Jackson", also: ["Jackson", "Majkl Džekson", "Džekson"] },
    { question: "Koliko žica ima obična gitara?", answer: "6", also: ["šest"] },
    { question: "Ko je bio pjevač grupe Queen?", answer: "Freddie Mercury", also: ["Mercury", "Fredi Merkjuri", "Merkjuri", "Freddie", "Freddy", "Fredi"] },
    { question: "Koja bosanska grupa pjeva pjesmu „U.S.A.”?", answer: "Dubioza kolektiv", also: ["Dubioza"] },
    { question: "Koji sarajevski pjevač je otpjevao „Ti si mi u krvi”?", answer: "Zdravko Čolić", also: ["Čolić", "Čola"] },
    { question: "Koji instrument ima 88 tipki, crnih i bijelih?", answer: "Klavir", also: ["Piano", "Pijanino"] },
  ],
  "🎬 Film i TV": [
    { question: "Ko je režirao film „Ničija zemlja”, dobitnik Oscara?", answer: "Danis Tanović", also: ["Tanović"] },
    { question: "Ko je glumio Jacka u filmu „Titanic”?", answer: "Leonardo DiCaprio", also: ["DiCaprio", "Di Kaprio", "Leonardo Di Kaprio"] },
    { question: "Koji film Jasmile Žbanić o Srebrenici je bio nominovan za Oscara?", answer: "Quo Vadis, Aida?", also: ["Kvo vadis Aida", "Aida", "Ajda"] },
    { question: "Koji dječak čarobnjak ima ožiljak na čelu u obliku munje?", answer: "Harry Potter", also: ["Potter", "Hari Poter", "Poter"] },
    { question: "Koja serija prati sarajevsku porodicu Fazlinović?", answer: "Lud, zbunjen, normalan" },
    { question: "Koje boje su Štrumfovi?", answer: "Plave", also: ["Plavi", "Plava"] },
    { question: "Ko je režirao film „Jurassic park”?", answer: "Steven Spielberg", also: ["Spielberg", "Stiven Spilberg", "Spilberg"] },
    { question: "Kako se zove otac porodice Simpson?", answer: "Homer", also: ["Homer Simpson"] },
    { question: "Kako se zove partizan iz filma koji „brani Sarajevo”?", answer: "Valter" },
    { question: "Ko je glumio Terminatora?", answer: "Arnold Schwarzenegger", also: ["Schwarzenegger", "Arnold Švarceneger", "Švarceneger", "Arnold"] },
  ],
  "📚 Knjige i jezik": [
    { question: "Ko je napisao roman „Na Drini ćuprija”?", answer: "Ivo Andrić", also: ["Andrić"] },
    { question: "Ko je napisao roman „Derviš i smrt”?", answer: "Meša Selimović", also: ["Selimović"] },
    { question: "Ko je napisao „Ježevu kućicu”?", answer: "Branko Ćopić", also: ["Ćopić"] },
    { question: "Ko je napisao „Romea i Juliju”?", answer: "William Shakespeare", also: ["Shakespeare", "Vilijam Šekspir", "Šekspir"] },
    { question: "Ko je napisao zbirku pjesama „Kameni spavač”?", answer: "Mak Dizdar", also: ["Dizdar"] },
    { question: "Kojeg detektiva je izmislio Arthur Conan Doyle?", answer: "Sherlock Holmes", also: ["Sherlock", "Šerlok Holms", "Šerlok"] },
    { question: "Koliko slova ima bosanska abeceda?", answer: "30", also: ["trideset"] },
    { question: "Ko je napisao roman „Zločin i kazna”?", answer: "Fjodor Dostojevski", also: ["Dostojevski"] },
    { question: "Koje je službeno pismo u BiH, pored latinice?", answer: "Ćirilica" },
    { question: "Kojem drvenom lutku raste nos kad laže?", answer: "Pinokio" },
  ],
  "🍽️ Hrana i piće": [
    { question: "Koje jelo od mljevenog mesa se služi u somunu s lukom?", answer: "Ćevapi", also: ["Ćevape", "Ćevapčići"] },
    { question: "Kako se u Bosni zove pita s mesom, i nikako drugačije?", answer: "Burek" },
    { question: "Čime se pune jabuke u tufahijama?", answer: "Orasi", also: ["Orah", "Orasima", "Oraha"] },
    { question: "Koji kolač od jufki, oraha i agde se pravi za Bajram?", answer: "Baklava" },
    { question: "Iz koje države potiče suši kakav danas poznajemo?", answer: "Japan" },
    { question: "Od kojeg povrća se pravi pomfrit?", answer: "Krompir", also: ["Kompir", "Krtola"] },
    { question: "U kojoj posudi se kuha bosanska kafa?", answer: "Džezva", also: ["Džezvi", "Jezva", "Jezvi"] },
    { question: "Po kojoj planini se zove bijeli sir iz okoline Travnika?", answer: "Vlašić" },
    { question: "Koje voće je glavni sastojak umaka guacamole?", answer: "Avokado" },
    { question: "Koji je najskuplji začin na svijetu?", answer: "Šafran" },
  ],
  "🐺 Priroda": [
    { question: "Koja je najveća životinja na svijetu?", answer: "Plavi kit", also: ["Kit"] },
    { question: "Koja je najbrža životinja na kopnu?", answer: "Gepard" },
    { question: "Koja ptica s Antarktika ne leti, ali odlično pliva?", answer: "Pingvin" },
    { question: "Koliko nogu ima pauk?", answer: "8", also: ["osam"] },
    { question: "Koji cvijet je na grbu bosanske dinastije Kotromanića?", answer: "Ljiljan", also: ["Zlatni ljiljan"] },
    { question: "Koja je najviša životinja na svijetu?", answer: "Žirafa" },
    { question: "Kako se zove prašuma u Nacionalnom parku Sutjeska?", answer: "Perućica" },
    { question: "Koja je domaća pasmina pasa iz BiH i Hrvatske koja čuva stada?", answer: "Tornjak" },
    { question: "Koji insekt pravi med?", answer: "Pčela" },
    { question: "Koja je najveća životinja na kopnu?", answer: "Slon", also: ["Slonovi", "Afrički slon"] },
  ],
  "🔬 Nauka i tehnika": [
    { question: "Koja je planeta najbliža Suncu?", answer: "Merkur" },
    { question: "Koji hemijski element ima oznaku Au?", answer: "Zlato" },
    { question: "Ko je osmislio teoriju relativnosti?", answer: "Albert Einstein", also: ["Einstein", "Albert Ajnštajn", "Ajnštajn"] },
    { question: "Na koliko stepeni Celzijusa ključa voda na nivou mora?", answer: "100", also: ["sto", "stotinu"] },
    { question: "Koja je najveća planeta Sunčevog sistema?", answer: "Jupiter" },
    { question: "Koja kompanija pravi Windows?", answer: "Microsoft", also: ["Majkrosoft"] },
    { question: "Koji inovator, rođen u Smiljanu, je zaslužan za motor na naizmjeničnu struju?", answer: "Nikola Tesla", also: ["Tesla"] },
    { question: "Koji gas iz zraka nam treba za disanje?", answer: "Kisik", also: ["Kiseonik", "Kisika", "Oksigen"] },
    { question: "Koji organ pumpa krv kroz tijelo?", answer: "Srce" },
    { question: "Kako se zove galaksija u kojoj živimo?", answer: "Mliječni put", also: ["Mliječna staza"] },
  ],
};
export const QUESTIONS = Object.entries(CATEGORIES).flatMap(([category, list]) => list.map(q => ({ ...q, category })));

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
// seen: tekstovi već postavljenih pitanja, od najstarijeg. Prvo idu nepostavljena, pa ona koja odavno nisu bila.
export function pickQuestions(category, seen = []) {
  const from = name => {
    const all = QUESTIONS.filter(q => q.category === name), last = q => seen.lastIndexOf(q.question);
    const fresh = all.filter(q => last(q) < 0), old = all.filter(q => last(q) >= 0).sort((a, b) => last(a) - last(b));
    const half = Math.ceil(old.length / 2);  // miješa se i starija polovina, da se partije ne ponavljaju u krug
    return [...shuffle(fresh), ...shuffle(old.slice(0, half)), ...shuffle(old.slice(half))];
  };
  return category in CATEGORIES ? shuffle(from(category).slice(0, 10)) : shuffle(Object.keys(CATEGORIES)).map(name => from(name)[0]);
}

// Poruka na kraju: uzima se prva čiji "from" rezultat dostiže.
export const VERDICTS = [
  { from: 10, title: "Ovo je za desetku!", text: "Velika lepina, ekstra luk, i jogurt pride." },
  { from: 9, title: "Svaka čast!", text: "Osvajaš sedmicu u cijeloj lepini. Malo je falilo za desetku." },
  { from: 7, title: "Dobro je, dobro!", text: "Osvajaš sedmicu u cijeloj lepini." },
  { from: 5, title: "Može to i bolje", text: "Osvajaš peticu u pola lepine." },
  { from: 0, title: "Jedan ćevap", text: "Tek da potpodiš želudac. Hajde još jednom!" },
];
export const verdict = score => VERDICTS.find(v => score >= v.from);

export const accepted = q => [q.answer, ...(q.also ?? [])];
