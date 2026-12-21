// Restliche Krankheitsbilder (kompakter) + Clavien-Dindo fertig
SCORES.find(x=>x.id==="clavien").status="fertig";
const ALLG = t => H.unsicher(t||"Für dieses Thema gibt es keine eigene deutsche Leitlinie. Das Kapitel folgt allgemeinem chirurgischem Standard; bitte im Zweifel in Fachliteratur und Hausstandard prüfen.");

fill("k","zenker",{
  syn:["Hypopharynxdivertikel","Pulsionsdivertikel"],
  s:{
    kurz:`<ul><li>Pulsionsdivertikel an der Hinterwand des Hypopharynx im <b>Killian-Dreieck</b>, oberhalb des M. cricopharyngeus.</li><li>Dysphagie, Regurgitation unverdauter Speisen, Mundgeruch, Aspiration.</li><li>Diagnose: Breischluck; Endoskopie vorsichtig (Perforationsgefahr).</li><li>Therapie bei Beschwerden: <b>Myotomie des M. cricopharyngeus</b>, endoskopisch (Schwellendurchtrennung) oder offen transzervikal mit Divertikelabtragung.</li></ul>`,
    entstehung:`<ol><li>Der obere Ösophagussphinkter (M. cricopharyngeus) erschlafft beim Schlucken nicht richtig.</li><li>Der Druck im Hypopharynx steigt.</li><li>Schleimhaut wird durch die muskelschwache Stelle (Killian-Dreieck) gepresst: Pseudodivertikel.</li></ol>`,
    therapie:`<p>Nur bei Beschwerden. Endoskopische Septumdurchtrennung (flexibel oder starr) oder offene Myotomie mit Divertikulektomie bzw. -pexie; Ursache (Sphinkter) muss mitbehandelt werden.</p>`+ALLG(),
    pruefung:`<ul><li>Wo liegt das Killian-Dreieck?</li><li>Warum muss die Myotomie Teil der Therapie sein?</li></ul>`
  },
  sources:[], links:[["k","achalasie"]],
  cards:[{q:"Zenker-Divertikel – Lokalisation?",a:"Killian-Dreieck, dorsal am Hypopharynx oberhalb des M. cricopharyngeus."}]
});

fill("k","boerhaave",{
  syn:["spontane Ösophagusruptur","Ösophagusperforation"],
  s:{
    kurz:`<ul><li><b>Spontane Ruptur</b> der Speiseröhrenwand nach heftigem Erbrechen, meist distal links.</li><li>Mackler-Trias: Erbrechen, Thoraxschmerz, Hautemphysem – oft fehlt sie.</li><li><b>CT mit oralem wasserlöslichem Kontrastmittel</b>.</li><li>Notfall: Antibiotika, Antimykotika, Nahrungskarenz; früh Defektverschluss (Naht, Stent, endoskopische Vakuumtherapie) und Drainage.</li></ul>`,
    entstehung:`<ol><li>Beim Erbrechen gegen einen geschlossenen oberen Sphinkter steigt der Druck in der distalen Speiseröhre stark an.</li><li>Die Wand reißt an der schwächsten Stelle (distal links).</li><li>Mageninhalt gelangt ins Mediastinum: Mediastinitis, Pleuraempyem, Sepsis – hohe Sterblichkeit, wenn verzögert.</li></ol>`,
    diagnostik:`<p>CT Thorax/Abdomen mit oralem wasserlöslichem Kontrastmittel (Kontrastmittelaustritt, Mediastinalluft, Pleuraerguss); Endoskopie in erfahrener Hand.</p>`,
    therapie:`<ul><li>Antibiotika und Antimykotika, Nahrungskarenz, enterale Ernährung über Sonde/Jejunostomie.</li><li>Frühe Versorgung: Übernähung (mit Verstärkung), endoskopischer Stent oder Vakuumtherapie, Drainage von Mediastinum und Pleura.</li><li>Späte oder ausgedehnte Fälle: Ausleitung, im Extremfall Ösophagektomie.</li></ul>`+ALLG(),
    pruefung:`<ul><li>Boerhaave vs. Mallory-Weiss?</li><li>Mackler-Trias?</li></ul>`
  },
  sources:[], links:[["notfall","perforation"]],
  cards:[{q:"Boerhaave vs. Mallory-Weiss?",a:"Boerhaave: transmurale Ruptur (Mediastinitis). Mallory-Weiss: Schleimhauteinriss (Blutung)."}]
});

fill("k","gist",{
  syn:["Stromatumor","Imatinib","KIT"],
  s:{
    kurz:`<ul><li>Häufigster mesenchymaler Tumor des Verdauungstrakts, meist im Magen; Ursprung aus Cajal-Zellen; meist KIT- oder PDGFRA-Mutation.</li><li>Diagnose: Endoskopie/Endosonografie mit Biopsie (CD117, DOG1), Mutationsanalyse; CT.</li><li><b>Resektion</b> mit freiem Rand, <b>ohne Tumorruptur</b>; keine routinemäßige Lymphadenektomie.</li><li>Hohes Rezidivrisiko: <b>adjuvant Imatinib über 3 Jahre</b>; nicht resektabel/metastasiert: Imatinib.</li></ul>`,
    entstehung:`<p>Eine Mutation (meist KIT, seltener PDGFRA) schaltet einen Wachstumsrezeptor dauerhaft an. Die Tyrosinkinasehemmer (Imatinib) blockieren genau diesen Rezeptor.</p>`,
    therapie:`<ul><li>Lokalisiert und resektabel: Resektion (Magen oft als Keilresektion), R0, Kapsel nicht verletzen; Lymphknoten nur bei Befall.</li><li>Risiko nach Größe, Mitosen, Lage und Ruptur einschätzen; hohes Risiko: Imatinib adjuvant 3 Jahre (bei Imatinib-sensitiver Mutation).</li><li>Lokal fortgeschritten: neoadjuvant Imatinib, dann Resektion.</li><li>Tumorkonferenz, Sarkomzentrum.</li></ul>`+H.unsicher("Details nach S3-Leitlinie Weichgewebesarkome; die adjuvante Dauer von 3 Jahren entspricht dem üblichen Standard (z. B. Klinikpfaden); Grade siehe Langfassung."),
    pruefung:`<ul><li>Warum keine Lymphadenektomie beim GIST?</li><li>Welche Rolle spielt die Tumorruptur?</li></ul>`
  },
  sources:[src("sarkom")], links:[["k","magen-ca"]],
  cards:[{q:"GIST: Lymphadenektomie nötig?",a:"Nein, GIST metastasieren selten lymphogen; nur bei Befall."},{q:"Adjuvante Therapie beim GIST mit hohem Risiko?",a:"Imatinib über 3 Jahre."}]
});

fill("k","crohn",{
  syn:["CED","Ileitis terminalis","Strikturoplastik","Ileozäkalresektion"],
  s:{
    kurz:`<ul><li>Chronische transmurale Entzündung, diskontinuierlich, vom Mund bis zum After; häufig terminales Ileum.</li><li>Chirurgie heilt nicht – sie behandelt <b>Komplikationen</b>: Stenose, Abszess, Fistel, Perforation, Blutung, Therapieversagen.</li><li><b>Darm sparen</b>: begrenzte Resektion, Strikturoplastik.</li><li>Lokalisierte Ileozäkalbefallen: Ileozäkalresektion als gleichwertige Alternative zur Biologikatherapie besprechen.</li><li>Abszess: zuerst Drainage und Antibiotika, dann elektiv resezieren. Perianale Fistel: Faden plus medikamentös.</li></ul>`,
    entstehung:`<ol><li>Genetische Veranlagung, Mikrobiom und Umweltfaktoren (Rauchen!) stören die Darmbarriere und das Immunsystem.</li><li>Die Entzündung erfasst die ganze Wand (transmural) und bildet Granulome.</li><li>Folgen: Fibrose mit Stenosen, Fisteln zu Nachbarorganen und Haut, Abszesse.</li></ol>`,
    therapie:`<ul><li>Medikamentös (Gastroenterologie): Steroide, Immunsuppressiva, Biologika, kleine Moleküle.</li><li><b>Operation</b> bei Komplikationen oder Therapieversagen; möglichst laparoskopisch, darmsparend.</li><li><b>Ileozäkalbefall</b> ohne Komplikation: Resektion als Option neben Biologika.</li><li><b>Stenose</b>: Resektion oder Strikturoplastik; kurze Stenosen auch endoskopische Dilatation.</li><li><b>Abszess</b>: perkutane Drainage + Antibiotika, Ernährung optimieren, Steroide reduzieren, dann elektive Resektion.</li><li><b>Perianale Fisteln</b>: Abszess drainieren, lockerer Faden, medikamentöse Therapie; spätere Verschlussverfahren.</li><li>Nach Resektion: Rauchstopp, Rezidivprophylaxe nach Risiko, Endoskopie nach etwa 6–12 Monaten.</li></ul>`+H.unsicher("Empfehlungsgrade und genaue Zeitangaben bitte in der S3-Leitlinie (Version 4.1, 2024) nachsehen; hier als Zusammenfassung des üblichen Vorgehens."),
    stimmt:H.stimmt("Bei Crohn großzügig resezieren, damit es nicht wiederkommt","stimmt nicht","Rezidive treten unabhängig vom Resektionsausmaß auf; darmsparend operieren, um ein Kurzdarmsyndrom zu vermeiden."),
    pruefung:`<ul><li>Crohn vs. Colitis ulcerosa – Unterschiede?</li><li>Was ist eine Strikturoplastik?</li><li>Vorgehen bei Crohn-Abszess?</li></ul>`
  },
  sources:[src("crohn")], links:[["k","colitis"],["k","fistel"],["notfall","ileus"]],
  cards:[{q:"Crohn-Abszess: Vorgehen?",a:"Zuerst perkutane Drainage + Antibiotika, Optimierung, dann elektive Resektion."},{q:"Warum darmsparend beim Crohn?",a:"Rezidive kommen wieder; Ziel ist, ein Kurzdarmsyndrom zu vermeiden."}]
});

fill("k","colitis",{
  syn:["Colitis ulcerosa","CED","Proktokolektomie","Pouch","toxisches Megakolon"],
  s:{
    kurz:`<ul><li>Kontinuierliche Entzündung der Schleimhaut, beginnend im Rektum, auf das Kolon beschränkt.</li><li><b>OP-Indikationen</b>: therapierefraktäre Colitis, fulminante Colitis/toxisches Megakolon ohne Ansprechen auf Rescue-Therapie, Perforation, unstillbare Blutung, Dysplasie oder Karzinom.</li><li><b>Notfall</b>: subtotale Kolektomie mit endständigem Ileostoma (Rektum bleibt).</li><li><b>Elektiv</b>: restaurative Proktokolektomie mit ileoanalem J-Pouch – heilt die Kolitis.</li></ul>`,
    entstehung:`<p>Fehlregulierte Immunantwort gegen die Darmflora in der Schleimhaut; die Entzündung bleibt auf die Mukosa beschränkt (keine Fisteln). Lang bestehende ausgedehnte Kolitis erhöht das Karzinomrisiko; dazu Primär sklerosierende Cholangitis als häufige Begleiterkrankung.</p>`,
    therapie:`<ul><li>Medikamentös (5-ASA, Steroide, Biologika, kleine Moleküle).</li><li>Schwerer Schub: stationär, i. v. Steroide; ohne Ansprechen nach wenigen Tagen Rescue-Therapie oder Kolektomie – gemeinsam Gastroenterologie und Chirurgie.</li><li>Toxisches Megakolon/Perforation: Notfall-Kolektomie.</li><li>Elektiv: Proktokolektomie mit IPAA (meist zwei- oder dreizeitig mit Schutz-Ileostoma); Alternative Proktokolektomie mit endständigem Ileostoma.</li><li>Pouch-Komplikationen: Pouchitis, Insuffizienz, Funktionsstörung.</li></ul>`+H.unsicher("Zeitgrenzen und Grade siehe S3-Leitlinie Colitis ulcerosa (jährliche Updates)."),
    stimmt:H.stimmt("Bei schwerer Colitis wochenlang konservativ weiter","gefährlich","Ohne Ansprechen auf die intensivierte Therapie innerhalb weniger Tage muss frühzeitig über Rescue-Therapie oder Kolektomie entschieden werden; Verzögerung erhöht die Sterblichkeit."),
    pruefung:`<ul><li>OP-Indikationen bei Colitis ulcerosa?</li><li>Warum im Notfall das Rektum belassen?</li><li>Was ist ein J-Pouch?</li></ul>`
  },
  sources:[src("cu")], links:[["k","crohn"],["k","crc"],["op","stoma"]],
  cards:[{q:"Notfalloperation bei fulminanter Colitis ulcerosa?",a:"Subtotale Kolektomie mit endständigem Ileostoma, Rektum belassen."},{q:"Elektive kurative Operation bei Colitis ulcerosa?",a:"Restaurative Proktokolektomie mit ileoanalem J-Pouch."}]
});

fill("k","meckel",{
  syn:["Meckel-Divertikel","Ductus omphaloentericus"],
  s:{
    kurz:`<ul><li>Rest des Ductus omphaloentericus am Ileum; echtes Divertikel (alle Wandschichten).</li><li>Merkregel „2er-Regel“: etwa 2 % der Bevölkerung, etwa 2 Fuß (60 cm) vor der Bauhin-Klappe, oft etwa 2 Zoll lang, häufig mit ektopem Magen- oder Pankreasgewebe.</li><li>Komplikationen: <b>Blutung</b> (Kinder, ektope Magenschleimhaut), Divertikulitis, Invagination, Ileus.</li><li>Symptomatisch: Resektion (Divertikel- oder Segmentresektion).</li></ul>`,
    entstehung:`<p>Der Dottergang bildet sich in der Embryonalzeit nicht vollständig zurück. Ektope Magenschleimhaut bildet Säure, die die benachbarte Ileumschleimhaut ulzeriert – daher die schmerzlose Blutung beim Kind.</p>`,
    diagnostik:`<p>Blutung beim Kind: Meckel-Szintigrafie (Technetium reichert sich in Magenschleimhaut an); sonst CT, Laparoskopie.</p>`,
    therapie:`<p>Symptomatisches Divertikel: Resektion; bei breiter Basis oder ektopem Gewebe an der Basis Segmentresektion. Ob ein Zufallsbefund entfernt wird, ist umstritten.</p>`+ALLG(),
    pruefung:`<ul><li>2er-Regel?</li><li>Warum blutet ein Meckel-Divertikel?</li></ul>`
  },
  sources:[], links:[["k","appendizitis"],["notfall","ileus"]],
  cards:[{q:"Meckel-Divertikel: echtes oder Pseudodivertikel?",a:"Echtes Divertikel (alle Wandschichten)."}]
});

fill("k","net",{
  syn:["neuroendokrine Tumoren","Karzinoid","Karzinoidsyndrom","Chromogranin"],
  s:{
    kurz:`<ul><li>Tumoren aus neuroendokrinen Zellen; im Dünndarm (oft Ileum), Appendix, Rektum, Pankreas, Magen.</li><li><b>Karzinoidsyndrom</b> (Flush, Durchfall, Rechtsherz) meist erst bei Lebermetastasen (Serotonin umgeht die Leber).</li><li>Diagnostik: Chromogranin A, 5-HIAA im Urin, Somatostatinrezeptor-PET, Grading (Ki-67).</li><li><b>Dünndarm-NET</b>: Resektion mit <b>mesenterialer Lymphadenektomie</b>, oft multifokal – ganzen Dünndarm abtasten.</li><li><b>Appendix-NET</b>: unter 1 cm Appendektomie ausreichend; über 2 cm Hemikolektomie rechts.</li><li>Vor OP bei funktionellem Tumor Somatostatinanalogon gegen Karzinoidkrise.</li></ul>`,
    therapie:`<ul><li>Resektion von Primärtumor und Lymphknoten (auch bei Lebermetastasen oft sinnvoll, um Mesenterialfibrose und Ileus zu vermeiden).</li><li>Lebermetastasen: Resektion, Ablation, Embolisation; Somatostatinanaloga, PRRT.</li><li>Appendix-NET 1–2 cm: je nach Risikomerkmalen (Mesoappendix, Lage, Grading) Nachresektion.</li></ul>`+H.unsicher("Grundlage ist der allgemeine Standard der NET-Chirurgie (deutsche S2k-Leitlinie NET, AWMF 021-27, und ENETS-Leitlinien); die Grenzwerte zur Appendix sind gängige Regeln, bitte im Einzelfall in der aktuellen Leitlinie prüfen."),
    pruefung:`<ul><li>Warum Karzinoidsyndrom meist erst bei Lebermetastasen?</li><li>Appendix-NET – wann Hemikolektomie?</li></ul>`
  },
  sources:[{t:"S2k-Leitlinie Neuroendokrine Tumore (DGVS), AWMF 021-27",u:"https://register.awmf.org/de/leitlinien/detail/021-027"}], links:[["k","appendizitis"],["op","hemikolektomie-re"]],
  cards:[{q:"Warum Karzinoidsyndrom meist erst bei Lebermetastasen?",a:"Serotonin aus dem Darm wird in der Leber abgebaut; Lebermetastasen geben es direkt in den Kreislauf."}]
});

fill("k","leberzysten",{
  syn:["Echinokokkose","Hydatidenzyste","Fuchsbandwurm","Hundebandwurm"],
  s:{
    kurz:`<ul><li><b>Einfache Leberzysten</b>: häufig, harmlos; nur bei Beschwerden behandeln (laparoskopische Entdachung).</li><li><b>Zystische Echinokokkose</b> (Hundebandwurm, E. granulosus): Zysten mit Tochterzysten; Therapie nach Stadium – Albendazol, PAIR oder Operation.</li><li><b>Alveoläre Echinokokkose</b> (Fuchsbandwurm, E. multilocularis): wächst wie ein Tumor; radikale Resektion plus Albendazol über lange Zeit.</li><li>Echinokokkuszysten nicht unbedacht punktieren (Anaphylaxie, Aussaat).</li></ul>`,
    diagnostik:`<p>Sonografie (WHO-Stadien CE1–CE5), CT/MRT, Serologie.</p>`,
    therapie:`<ul><li>E. granulosus: kleine aktive Zysten Albendazol; PAIR (Punktion, Aspiration, Injektion skolizider Lösung, Reaspiration) bei geeigneten Stadien; Operation bei großen, komplizierten Zysten – Albendazol-Schutz perioperativ, Austritt vermeiden.</li><li>E. multilocularis: Resektion wie bei Tumor (R0) plus Albendazol mindestens 2 Jahre; inoperabel: Albendazol dauerhaft.</li></ul>`+H.unsicher("Grundlage ist der WHO-Expertenkonsens von 2010; Dauer und Dosierung von Albendazol nach Fachinformation und Infektiologie."),
    pruefung:`<ul><li>Unterschiede E. granulosus und E. multilocularis?</li><li>Was ist PAIR?</li></ul>`
  },
  sources:[src("echino")], links:[["k","hcc"],["k","lebermeta"]],
  cards:[{q:"Alveoläre Echinokokkose – Therapie?",a:"Radikale Resektion (R0) plus Albendazol über lange Zeit."}]
});

fill("k","gb-ca",{
  syn:["Gallenblasenkarzinom","Porzellangallenblase","Gallenblasenpolyp"],
  s:{
    kurz:`<ul><li>Oft Zufallsbefund nach Cholezystektomie.</li><li><b>Tis/T1a</b> nach Cholezystektomie mit R0: <b>keine</b> Nachresektion.</li><li><b>Ab T1b</b>: onkologische Nachresektion (Leberbett, Lymphknoten), wenn kurativ möglich.</li><li>Präoperativ bekannt: Resektion bei cM0 und möglicher R0.</li><li>Adjuvant Capecitabin nach R0/R1-Resektion.</li><li>Polypen ab 10 mm: Cholezystektomie anbieten.</li></ul>`,
    entstehung:`<p>Chronische Entzündung durch Steine (Porzellangallenblase), große Polypen, PSC und anatomische Varianten erhöhen das Risiko.</p>`,
    therapie:`<p>Je nach T-Kategorie Nachresektion; keine neoadjuvante Chemotherapie außerhalb von Studien; Tumorkonferenz.</p>`,
    pruefung:`<ul><li>Zufälliges Gallenblasenkarzinom pT1b – Vorgehen?</li></ul>`,
    leitlinie:H.rec("EK","Tis/T1a nach Cholezystektomie mit R0: keine Nachresektion; ab T1b onkologische Nachresektion.","4.24, 4.25")+H.rec("B","Adjuvantes Capecitabin nach R0/R1-Resektion.","4.37")+H.rec("EK","Cholezystektomie bei Polypen ab 10 mm anbieten.","4.5")
  },
  sources:[src("hcc"), src("galle")], links:[["k","cholezystolithiasis"],["k","klatskin"]],
  cards:[{q:"Zufälliges Gallenblasenkarzinom T1a – Nachresektion?",a:"Nein (bei R0)."}]
});

fill("k","klatskin",{
  syn:["perihiläres Cholangiokarzinom","Gallengangskarzinom","CCA"],
  s:{
    kurz:`<ul><li>Gallengangskarzinom an der Hepatikusgabel: schmerzloser Ikterus.</li><li>Staging mit dynamischem Leber-MRT (MRCP) und Mehrphasen-CT; Einteilung nach Bismuth-Corlette.</li><li>Resektion, wenn R0 möglich (meist mit Leberresektion inkl. Segment 1).</li><li>Präoperative Galleableitung interdisziplinär entscheiden; bei Cholangitis sofort.</li><li>Transplantation nur in Studien; adjuvant Capecitabin.</li></ul>`,
    therapie:`<p>Große Leberresektion mit Gallengangsresektion und Lymphadenektomie; vorher ggf. Pfortaderembolisation für ausreichende Restleber. Nicht resektabel: Galleableitung, Systemtherapie.</p>`,
    pruefung:`<ul><li>Bismuth-Corlette?</li><li>Warum Pfortaderembolisation?</li></ul>`,
    leitlinie:H.rec("A","Staging mit dynamischem Leber-MRT und Mehrphasen-CT.","4.14")+H.rec("EK","Resektion von pCCA, dCCA, iCCA, wenn R0 möglich erscheint.","4.22")+H.rec("EK","Präoperative Galleableitung interdisziplinär; bei Cholangitis sofort.","4.32")+H.rec("A","Keine neoadjuvante Chemotherapie außerhalb von Studien bei primär resektablen Tumoren.","4.38")
  },
  sources:[src("hcc")], links:[["score","bismuth"],["k","gb-ca"]],
  cards:[{q:"Klatskin-Tumor: Transplantation?",a:"Nur in Studien (bei nicht resektablem pCCA mit Mayo-Kriterien)."}]
});

fill("k","ipmn",{
  syn:["IPMN","MCN","seröses Zystadenom","Pankreaszyste"],
  s:{
    kurz:`<ul><li>Zystische Pankreastumoren: serös (fast immer gutartig), muzinös (MCN, IPMN – Vorstufen des Karzinoms).</li><li>Abklärung: MRT/MRCP, Endosonografie (ggf. Punktion).</li><li><b>Absolute OP-Indikation</b> (Europa 2018): Ikterus durch die Zyste, kontrastmittelaufnehmende solide Anteile, Wandknoten ≥ 5 mm, positive Zytologie, Hauptgang ≥ 10 mm.</li><li><b>Relative Indikationen</b>: Wachstum ≥ 5 mm/Jahr, CA 19-9 erhöht, Hauptgang 5–9,9 mm, Zyste ≥ 40 mm, neuer Diabetes, Pankreatitis durch die Zyste, Wandknoten unter 5 mm.</li></ul>`,
    therapie:`<p>Resektion nach Lage (Whipple, Linksresektion, ggf. parenchymsparend); ohne Indikation Überwachung mit MRT/Endosonografie.</p>`+H.unsicher("Die S3-Leitlinie Pankreaskarzinom empfiehlt, sich bei IPMN an den europäischen oder internationalen Leitlinien zu orientieren (A); hier nach der europäischen Leitlinie 2018."),
    pruefung:`<ul><li>Absolute OP-Indikationen bei IPMN?</li></ul>`
  },
  sources:[src("zysten"), src("pankreas")], links:[["k","pankreas-ca"],["op","whipple"]],
  cards:[{q:"Absolute OP-Indikationen bei IPMN (Europa 2018)?",a:"Ikterus, kontrastmittelaufnehmender solider Anteil, Wandknoten ≥ 5 mm, positive Zytologie, Hauptgang ≥ 10 mm."}]
});

fill("k","milzruptur",{
  syn:["Milzverletzung","Milztrauma","Splenektomie"],
  s:{
    kurz:`<ul><li><b>Kreislaufinstabil</b> nach Trauma mit freier Flüssigkeit: Notfall-Laparotomie, meist Splenektomie.</li><li><b>Stabil</b>: CT mit Kontrastmittel; <b>nicht operative Therapie</b> mit Überwachung, bei Kontrastmittelaustritt/Pseudoaneurysma Angioembolisation.</li><li>Zweizeitige Ruptur Tage später möglich.</li><li>Nach Splenektomie <b>Impfungen</b> (Pneumokokken, Meningokokken, Haemophilus influenzae b) und Aufklärung über OPSI.</li></ul>`,
    entstehung:`<p>Die Milz ist stark durchblutet und hat eine dünne Kapsel. Ein subkapsuläres Hämatom kann zunächst halten und später rupturieren (zweizeitig).</p>`,
    klassifikation:`<p>AAST-Grade I–V (Hämatom, Lazeration bis Zertrümmerung/Hilusabriss); WSES ergänzt den Kreislaufzustand.</p>`,
    therapie:`<ul><li>Nicht operativ nur mit Überwachungsmöglichkeit (Intensiv/IMC, OP rund um die Uhr).</li><li>Splenektomie bei Instabilität oder Versagen der konservativen Therapie.</li><li>Impfungen: elektiv mindestens etwa 2 Wochen vorher, im Notfall etwa 2 Wochen danach.</li></ul>`+H.unsicher("Grundlage ist die internationale WSES-Leitlinie 2017; Impfempfehlungen nach aktueller STIKO."),
    pruefung:`<ul><li>Was ist OPSI?</li><li>Wann nicht operativ bei Milzverletzung?</li></ul>`
  },
  sources:[src("milz")], links:[["k","splenektomie-ind"],["notfall","akutes-abdomen"]],
  cards:[{q:"Was ist OPSI?",a:"Overwhelming Post-Splenectomy Infection – fulminante Sepsis (v. a. Pneumokokken) nach Splenektomie."}]
});

fill("k","splenektomie-ind",{
  s:{
    kurz:`<ul><li><b>Trauma</b> mit Instabilität.</li><li><b>Hämatologisch</b>: therapierefraktäre ITP, hereditäre Sphärozytose, ausgewählte hämolytische Anämien.</li><li><b>Tumoren/Zysten</b> der Milz, Milzabszess, Milzarterienaneurysma (je nach Befund).</li><li>Bevorzugt laparoskopisch; Impfungen und OPSI-Aufklärung.</li></ul>`,
    therapie:`<p>Laparoskopische Splenektomie (Rechtsseitenlage), Hilus mit Stapler; Nebenmilzen bei ITP mitentfernen. Postoperativ Thrombozytose, Pfortaderthrombose beachten.</p>`+ALLG(),
    pruefung:`<ul><li>Warum bei ITP Nebenmilzen suchen?</li></ul>`
  },
  sources:[src("milz")], links:[["k","milzruptur"]],
  cards:[{q:"Warum bei Splenektomie wegen ITP Nebenmilzen entfernen?",a:"Sie können die Erkrankung weiter unterhalten (Rezidiv)."}]
});

fill("k","nabelhernie",{
  syn:["Nabelbruch","epigastrische Hernie","Rektusdiastase"],
  s:{
    kurz:`<ul><li>Primäre Bauchwandhernie am Nabel oder in der Linea alba.</li><li>Netzreparation bevorzugt; bei sehr kleinen Defekten (unter 1 cm) Naht möglich.</li><li>Netz bevorzugt präperitoneal; offener Zugang bei kleinen Hernien.</li><li>Inkarzeration: Notfall.</li></ul>`,
    therapie:`<p>Offene Reparation mit präperitonealem Netz; bei größeren Defekten oder Rektusdiastase minimalinvasive Verfahren je nach Erfahrung.</p>`+H.unsicher("Grundlage ist die internationale EHS/AHS-Leitlinie 2020; die Grenzwerte sind vereinfacht wiedergegeben."),
    pruefung:`<ul><li>Naht oder Netz bei Nabelhernie?</li></ul>`
  },
  sources:[src("nabel")], links:[["k","narbenhernie"],["notfall","inkarzeration"]],
  cards:[{q:"Nabelhernie: bevorzugte Netzlage?",a:"Präperitoneal."}]
});

fill("k","schenkelhernie",{
  syn:["Femoralhernie"],
  s:{
    kurz:`<ul><li>Durchtritt unter dem Leistenband, medial der V. femoralis (Lacuna vasorum); häufiger bei älteren Frauen.</li><li><b>Hohes Inkarzerationsrisiko</b> – zeitnah operieren, nicht abwarten.</li><li>Bevorzugt <b>laparoendoskopisch</b> (TAPP/TEP) mit Netz.</li><li>Notfall: Bauchraum mit beurteilen (Darmvitalität).</li></ul>`,
    anatomie:`<p>Femoralkanal: vorn Leistenband, hinten Lig. pectineum (Cooper), medial Lig. lacunare, lateral V. femoralis. Die enge, starre Pforte erklärt die häufige Einklemmung.</p>`,
    therapie:`<p>Elektiv laparoendoskopisch; offen von femoral oder inguinal möglich; Netz. Richter-Hernie beachten.</p>`,
    pruefung:`<ul><li>Grenzen des Femoralkanals?</li><li>Warum zeitnah operieren?</li></ul>`
  },
  sources:[src("herniasurge"), src("herniasurgeDE")], links:[["k","leistenhernie"],["op","tapp"],["notfall","inkarzeration"]],
  cards:[{q:"Schenkelhernie: Lage zur V. femoralis?",a:"Medial der V. femoralis, unter dem Leistenband."}]
});
