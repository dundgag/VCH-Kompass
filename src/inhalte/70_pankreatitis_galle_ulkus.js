// Pankreatitis (akut/chronisch), Choledocholithiasis/Cholangitis, Ulkus, Peritonitis, Atlanta, Bismuth
fill("k","pankreatitis-akut",{
  syn:["Pankreatitis","biliäre Pankreatitis","Nekrose","Atlanta"],
  s:{
    kurz:`<ul>
      <li><b>Diagnose:</b> 2 von 3 – typischer Schmerz, Lipase ≥ 3-fach erhöht, typische Bildgebung. Bei typischem Bild keine CT zur Bestätigung.</li>
      <li><b>Ursache suchen:</b> Sonografie (Gallensteine), Cholestaseparameter, Transaminasen, Triglyzeride, Kalzium.</li>
      <li><b>Flüssigkeit</b> kontrolliert und zielgerichtet, bevorzugt Ringer-Laktat; Schmerztherapie mit Opioiden.</li>
      <li><b>Früh essen</b> bei leichter Form (ab Tag 1); bei schwerer Form früh enteral. Keine prophylaktischen Antibiotika.</li>
      <li><b>Biliär:</b> ERCP nur bei Cholangitis oder nachgewiesener Obstruktion; bei leichter biliärer Pankreatitis Cholezystektomie im selben Aufenthalt.</li>
      <li><b>Infizierte Nekrose:</b> Step-up, bevorzugt endoskopisch; offene Operation nur ausnahmsweise.</li>
    </ul>`,
    definition:`<p>Akute Entzündung der Bauchspeicheldrüse. Häufigste Ursachen in Deutschland: <b>Gallensteine</b> und <b>Alkohol</b>; seltener Hypertriglyzeridämie, Hyperkalzämie, Medikamente, nach ERCP. Meist leicht, etwa jede fünfte schwer mit Nekrosen und Organversagen.</p>`+H.unsicher("Der Anteil schwerer Verläufe ist ein Literaturrichtwert."),
    anatomie:`<p>Der Ductus pancreaticus mündet meist gemeinsam mit dem Ductus choledochus an der Papilla Vateri. Ein Stein an der Papille kann deshalb beide Gänge verlegen – Grundlage der biliären Pankreatitis.</p>`,
    entstehung:`<ol>
      <li>Ein Auslöser (Stein an der Papille, Alkohol) stört den Abfluss und die Zellfunktion.</li>
      <li>Verdauungsenzyme (Trypsin) werden schon <b>in der Drüse</b> aktiviert.</li>
      <li>Die Drüse verdaut sich selbst: Ödem, Entzündung, bei schwerem Verlauf <b>Nekrose</b> und Fettgewebsnekrosen (Kalzium wird gebunden – Hypokalzämie).</li>
      <li>Entzündungsmediatoren gelangen ins Blut: <b>SIRS</b>, Kapillarleck, Flüssigkeit verschwindet in den dritten Raum.</li>
      <li>Organversagen (Kreislauf, Lunge, Niere); später kann die Nekrose infiziert werden (meist ab der 2.–4. Woche).</li>
    </ol>`,
    klinik:`<ul><li>Gürtelförmiger Oberbauchschmerz, oft in den Rücken; Übelkeit, Erbrechen.</li><li>„Gummibauch“, Darmatonie, Fieber.</li><li>Schwer: Schock, Luftnot, Oligurie; selten Grey-Turner- (Flanken) oder Cullen-Zeichen (Nabel) als Hinweis auf hämorrhagische Nekrose.</li></ul>`,
    diagnostik:`<ol>
      <li>Lipase; bei typischem Schmerz und Lipase ≥ 3-fach keine CT zur Bestätigung.</li>
      <li>Ätiologie: Cholestaseparameter, Transaminasen, <b>Sonografie</b>, Triglyzeride, albuminkorrigiertes Kalzium.</li>
      <li>Schweregrad: Risikofaktoren, SIRS und Labor bei Aufnahme und nach 48 h; Hinweise für Intensivstation z. B. BISAP ≥ 3, Harnstoff-N ≥ 25 mg/dl.</li>
      <li><b>Keine CT</b> zur Nekrosesuche in den ersten 3 Tagen.</li>
      <li>Über 40 Jahre mit unklarer Ursache: Bildgebung innerhalb von 3 Monaten (Karzinom ausschließen).</li>
    </ol>`,
    klassifikation:`<p>Schweregrad nach der <b>revidierten Atlanta-Klassifikation</b>, siehe Scores.</p>`,
    therapie:`<ul>
      <li><b>Flüssigkeit:</b> kontrolliert und zielgerichtet; wenn das nicht möglich ist, mit 200–250 ml/h starten; Ringer-Laktat; ZVD nicht als Ziel.</li>
      <li><b>Schmerz:</b> Opioide, bevorzugt Buprenorphin oder Pethidin.</li>
      <li><b>Ernährung:</b> leicht – orale Kost am ersten Tag, keine parenterale Ernährung; schwer – früh enteral (nasogastral und nasojejunal gleichwertig).</li>
      <li><b>Keine</b> prophylaktischen Antibiotika, keine Probiotika.</li>
      <li><b>Biliär:</b> ERCP mit Papillotomie bei Cholangitis oder nachgewiesener Obstruktion; nicht bei leichter biliärer Pankreatitis ohne diese. Cholezystektomie im selben Aufenthalt bei leichter Form; bei schwerer nekrotisierender Form Zeitpunkt individuell.</li>
      <li><b>Infizierte Nekrose:</b> Endosonografie plus CT/MRT vor Intervention; Antibiotika bei Verdacht auf Infektion; <b>Step-up</b> (Drainage → Nekrosektomie), bevorzugt endoskopisch (LAMS oder Plastikstents); offene Operation nur ausnahmsweise.</li>
      <li>Abdominelles Kompartmentsyndrom beachten (Blasendruck).</li>
    </ul>`,
    komplikationen:`<ul><li><b>Lokal:</b> akute Flüssigkeitsansammlung, Pseudozyste (nach 4 Wochen), akute nekrotische Ansammlung, Walled-off Necrosis (nach 4 Wochen), Infektion, Blutung (Pseudoaneurysma), Milz-/Pfortaderthrombose.</li><li><b>Systemisch:</b> Organversagen, ARDS, akutes Nierenversagen, ACS.</li></ul>`,
    nachsorge:`<p>Strukturierte Nachsorge nach nicht leichter Erstepisode; Alkoholkarenz; bei biliärer Ursache Cholezystektomie.</p>`,
    stimmt:H.stimmt("Bei Pankreatitis nüchtern lassen, bis die Lipase normal ist","stimmt nicht","Bei leichter Pankreatitis orale Kost am ersten Tag (A). Die Lipase bestimmt nicht den Kostaufbau.")+
      H.stimmt("Jede Pankreatitis bekommt Antibiotika","stimmt nicht","Keine prophylaktischen Antibiotika; erst bei Verdacht auf infizierte Nekrose.")+
      H.stimmt("Bei biliärer Pankreatitis immer sofort ERCP","stimmt nicht","Nur bei Cholangitis oder nachgewiesener Obstruktion (A). Diagnostische ERCP ist obsolet.")+
      H.stimmt("Morphin ist bei Pankreatitis verboten (Sphinkterspasmus)","nicht belegt","Opioide sind zur Schmerztherapie empfohlen; die Leitlinie nennt Buprenorphin und Pethidin bevorzugt."),
    pruefung:`<ul><li>Diagnosekriterien der akuten Pankreatitis?</li><li>Revidierte Atlanta-Klassifikation?</li><li>Wann ERCP, wann Cholezystektomie?</li><li>Was ist der Step-up-Ansatz?</li></ul>`,
    leitlinie:
      H.rec("A","Ringer-Laktat als primäre Infusionslösung; kontrollierte, zielgerichtete Volumentherapie.","Empfehlungen 6.1, 6.8")+
      H.rec("A","Leichte Pankreatitis: orale Kost am ersten Tag; keine parenterale Ernährung.","Empfehlungen 7.7, 7.8")+
      H.rec("A","ERCP mit Papillotomie bei Cholangitis oder nachgewiesener Obstruktion; nicht bei leichter biliärer Pankreatitis ohne diese.","Empfehlungen 8.3, 8.5, 8.6")+
      H.rec("A","Cholezystektomie bei leichter biliärer Pankreatitis im selben Aufenthalt.","Empfehlung 8.11")+
      H.rec("A","Step-up-Ansatz bei infizierter Nekrose; offene Operation nur ausnahmsweise; keine prophylaktischen Antimikrobiotika.","Empfehlungen 9.3, 9.11, 9.12")+
      H.recBundle("Weitere Empfehlungen (gebündelt)",[
        "Diagnose 2 von 3 Kriterien (starker Konsens); keine CT bei typischem Bild; Sonografie zuerst bei Lipase unter 3-fach (B); keine Nekrose-CT in den ersten 3 Tagen (B).",
        "Ätiologie-Labor und Sonografie bei Aufnahme (B).",
        "Start 200–250 ml/h, wenn keine zielgerichtete Therapie möglich (B); ZVD nicht als Ziel.",
        "Opioide (Buprenorphin, Pethidin) (B).",
        "Schwer: früh enteral (B); keine Antibiotikaprophylaxe bei leichter Form (B); keine Probiotika (A).",
        "Endoskopischer Zugang bevorzugt (B); LAMS oder Plastikstents (B).",
        "Über 40 Jahre, unklare Ursache: Bildgebung innerhalb 3 Monaten (B)."
      ])
  },
  sources:[src("pankreatitis"),{t:"Studie: Banks PA et al. Classification of acute pancreatitis—2012: revision of the Atlanta classification. Gut 2013;62:102–111",u:"https://pubmed.ncbi.nlm.nih.gov/23100216/"}],
  links:[["score","atlanta"],["k","cholezystolithiasis"],["k","choledocholithiasis"],["notfall","acs"],["k","pankreatitis-chron"]],
  cards:[
    {q:"Diagnosekriterien der akuten Pankreatitis?",a:"2 von 3: typischer Schmerz, Lipase ≥ 3-fach, typische Bildgebung."},
    {q:"Infusionslösung der Wahl bei Pankreatitis?",a:"Ringer-Laktat (A)."},
    {q:"ERCP bei biliärer Pankreatitis – wann?",a:"Bei Cholangitis oder nachgewiesener Obstruktion (A)."},
    {q:"Cholezystektomie nach leichter biliärer Pankreatitis – wann?",a:"Im selben stationären Aufenthalt (A)."},
    {q:"Antibiotikaprophylaxe bei akuter Pankreatitis?",a:"Nein; erst bei Verdacht auf Infektion."}
  ],
  quiz:[{q:"Leichte biliäre Pankreatitis, Bilirubin normal, kein Gangstein. Vorgehen?",o:["Sofort ERCP","Cholezystektomie im selben Aufenthalt","Cholezystektomie nach 6 Wochen","Antibiotika und Nahrungskarenz"],c:1,e:"ERCP nur bei Cholangitis/Obstruktion; Cholezystektomie im selben Aufenthalt (A)."}]
});

fill("k","pankreatitis-chron",{
  syn:["chronische Pankreatitis","Frey","Beger","Pankreasgangsteine"],
  s:{
    kurz:`<ul>
      <li>Wiederkehrende Entzündung mit Umbau zu Narbengewebe: <b>Schmerz</b>, exokrine (Fettstühle) und endokrine (Diabetes) Insuffizienz.</li>
      <li>Häufigste Ursache: Alkohol, dazu Rauchen.</li>
      <li><b>Enzymersatz</b> zu den Mahlzeiten bei Steatorrhö.</li>
      <li><b>Schmerz mit erweitertem Gang:</b> Opioide höchstens etwa 6 Monate vor einer Operation; frühe Operation (Frey, Beger, Whipple) ist langfristig besser als die Endoskopie.</li>
      <li>Karzinomrisiko erhöht.</li>
    </ul>`,
    entstehung:`<ol><li>Wiederholte Entzündungen zerstören Drüsengewebe.</li><li>Sternzellen bilden Bindegewebe: Fibrose, Verkalkungen, Gangstenosen und Gangsteine.</li><li>Der Gang staut sich, der Druck steigt; Nerven werden einbezogen: chronischer Schmerz.</li><li>Am Ende fehlen Enzyme und Insulin.</li></ol>`,
    therapie:`<ul>
      <li>Alkohol- und Nikotinkarenz.</li>
      <li><b>Enzymersatz</b> (Pankreatin) bei Steatorrhö über 15 g/Tag oder 7–15 g/Tag mit Beschwerden; zu den Mahlzeiten; Start etwa 40 000–50 000 Lipase-Einheiten pro Hauptmahlzeit.</li>
      <li><b>Schmerz:</b> WHO-Stufenschema; bei deutlich erweitertem Gang Opioide nicht länger als 6 Monate vor der Operation; Operation etwa 2–6 Monate nach Beginn der Opioidtherapie.</li>
      <li><b>Operation:</b> Beger, Frey, Bern-Modifikation, Kausch-Whipple; bei Gangsteinen langfristig besser als Endoskopie.</li>
      <li><b>Endoskopisch:</b> Gangstent bei symptomatischen Steinen oder Stenosen.</li>
    </ul>`+H.unsicher("Präparate und Dosierungen nach Fachinformation."),
    pruefung:`<ul><li>Frey vs. Beger – Prinzip?</li><li>Wann operieren bei chronischer Pankreatitis?</li></ul>`,
    leitlinie:H.rec("A","Enzymersatz bei Steatorrhö über 15 g/Tag; zu den Mahlzeiten.","Empfehlungen 13.12, 13.17")+
      H.rec("A","Bei erweitertem Gang Opioide nicht länger als 6 Monate vor der Operation; Operation etwa 2–6 Monate nach Opioidbeginn.","Empfehlungen 14.1, 15.4")+
      H.rec("B","Operation bei Gangsteinen langfristig der Endoskopie überlegen.","Empfehlung 14.25")
  },
  sources:[src("pankreatitis")],
  links:[["k","pankreatitis-akut"],["k","pankreas-ca"],["op","whipple"]],
  cards:[{q:"Wann Enzymersatz bei chronischer Pankreatitis?",a:"Steatorrhö über 15 g/Tag, oder 7–15 g/Tag mit Beschwerden (A)."},{q:"Operation oder Endoskopie bei Gangsteinen langfristig?",a:"Operation überlegen (B)."}]
});

fill("k","choledocholithiasis",{
  syn:["Gangsteine","Cholangitis","Charcot","ERC"],
  s:{
    kurz:`<ul>
      <li>Steine im Ductus choledochus: Kolik, <b>Ikterus</b>, Cholestase; Gefahr von <b>Cholangitis</b> und biliärer Pankreatitis.</li>
      <li>Wahrscheinlichkeit einschätzen: hoch → therapeutische ERC; mittel → Endosonografie oder MRCP; niedrig → keine diagnostische ERC.</li>
      <li><b>Cholangitis:</b> Antibiotika sofort, ERC mit Papillotomie innerhalb von 24 Stunden.</li>
      <li>Danach Cholezystektomie, nach Gangsanierung innerhalb von 72 Stunden.</li>
    </ul>`,
    definition:`<p>Steine im Gallengang, meist aus der Gallenblase abgewandert (sekundär), seltener im Gang entstanden (primär, z. B. bei Stenosen).</p>`,
    entstehung:`<ol><li>Ein Stein verlegt den Gang: Galle staut sich, Bilirubin steigt.</li><li>In der gestauten Galle vermehren sich Bakterien aus dem Darm.</li><li>Der Druck im Gang steigt, Bakterien gelangen ins Blut: <b>Cholangitis</b> bis zur Sepsis.</li></ol>`,
    klinik:`<ul><li><b>Charcot-Trias:</b> Fieber (Schüttelfrost), Ikterus, Schmerz im rechten Oberbauch.</li><li><b>Reynolds-Pentade:</b> zusätzlich Schock und Bewusstseinsstörung – schwere Cholangitis.</li></ul>`,
    diagnostik:`<ol><li>Bilirubin, γ-GT, AP, Transaminasen, Lipase; Entzündungswerte, Blutkulturen bei Fieber.</li><li>Sonografie: erweiterter Gang, Steine (oft nicht sichtbar).</li><li>Risiko einschätzen; Endosonografie oder MRCP bei mittlerer Wahrscheinlichkeit.</li><li>Cholangitis: Schweregrad bei Aufnahme und nach 24 h (z. B. Tokyo).</li></ol>`,
    therapie:`<ul><li>Symptomatische Gangsteine behandeln; asymptomatische erwägen.</li><li>ERC mit Papillotomie und Steinextraktion; keine prophylaktischen Antibiotika vor ERC, aber bei unvollständiger Sanierung.</li><li>Cholangitis: Antibiotika, ERC innerhalb 24 h; bei Schock sofort drainieren.</li><li>Therapiesplitting: ERC vor oder während der Cholezystektomie; Cholezystektomie innerhalb 72 h nach Gangsanierung.</li><li>Scheitert die ERC: perkutane transhepatische Drainage oder operative Gangrevision.</li></ul>`,
    stimmt:H.stimmt("Bei Gallengangsstein-Verdacht immer diagnostische ERC","stimmt nicht","Bei niedriger oder mittlerer Wahrscheinlichkeit keine diagnostische ERC (A); bei mittlerer zuerst Endosonografie oder MRCP."),
    pruefung:`<ul><li>Charcot-Trias und Reynolds-Pentade?</li><li>Zeitpunkt der ERC bei Cholangitis?</li></ul>`,
    leitlinie:H.rec("A","Cholangitis: ERC/Papillotomie innerhalb von 24 Stunden.","Gallensteine 6.40")+
      H.rec("A","Papillotomie vor transpapillärer Steinextraktion.","6.30")+
      H.rec("A","Keine prophylaktischen Antibiotika vor ERC.","6.43")+
      H.rec("B","Nach endoskopischer Gangsanierung Cholezystektomie innerhalb von 72 Stunden.","6.35")+
      H.unsicher("Die Gallenstein-Leitlinie ist von 2018 und wird überarbeitet.")
  },
  sources:[src("galle")],
  links:[["k","cholezystolithiasis"],["k","pankreatitis-akut"],["score","tokyo"]],
  cards:[{q:"Reynolds-Pentade?",a:"Charcot-Trias (Fieber, Ikterus, rechtsseitiger Oberbauchschmerz) plus Schock und Bewusstseinsstörung."},{q:"ERC bei Cholangitis – Zeitfenster?",a:"Innerhalb von 24 Stunden (A)."}]
});

fill("k","ulkus",{
  syn:["Magenulkus","Duodenalulkus","Helicobacter pylori","NSAR-Ulkus"],
  s:{
    kurz:`<ul>
      <li>Hauptursachen: <b>Helicobacter pylori</b> und <b>NSAR/ASS</b>.</li>
      <li>H. pylori nachweisen und <b>eradizieren</b>; Erfolg kontrollieren.</li>
      <li><b>Magenulkus</b>: biopsieren und endoskopisch kontrollieren (Karzinom!).</li>
      <li>Risikopatienten unter NSAR/ASS: PPI-Schutz.</li>
      <li>Chirurgie nur bei Komplikationen: Perforation, nicht stillbare Blutung, Stenose.</li>
    </ul>`,
    definition:`<p>Defekt der Schleimhaut von Magen oder Duodenum, der über die Muscularis mucosae hinausreicht (anders als die Erosion). H. pylori ist kausal mit Gastritis, Ulkus, Magenkarzinom und MALT-Lymphom verbunden.</p>`,
    entstehung:`<ol><li>Gleichgewicht zwischen <b>aggressiven</b> (Säure, Pepsin) und <b>schützenden</b> Faktoren (Schleim, Bikarbonat, Durchblutung, Prostaglandine).</li><li><b>H. pylori</b> schädigt die Schleimhautbarriere und erhöht (antral) die Säurebildung.</li><li><b>NSAR/ASS</b> hemmen die Prostaglandinbildung – Schleim, Bikarbonat und Durchblutung sinken.</li><li>Säure dringt in die Wand: Ulkus; tief genug, kommt es zu Blutung (Arterie) oder Perforation.</li></ol>`,
    klinik:`<ul><li>Epigastrischer Schmerz; klassisch Duodenalulkus Nüchternschmerz, Magenulkus Schmerz nach dem Essen (unzuverlässig).</li><li>Komplikationen: Blutung, Perforation, Magenausgangsstenose.</li><li>Unter NSAR oft ohne Schmerz bis zur Komplikation.</li></ul>`,
    diagnostik:`<ol><li>Gastroskopie mit Biopsien (Magenulkus: Rand und Grund, Karzinomausschluss).</li><li>H.-pylori-Nachweis (Histologie, Urease-Schnelltest; nicht invasiv Atemtest oder Stuhlantigen).</li><li>Medikamentenanamnese (NSAR, ASS, Steroide, Antikoagulanzien, SSRI).</li></ol>`,
    therapie:`<ul><li>PPI.</li><li>H.-pylori-Eradikation (z. B. Bismut-Quadrupeltherapie); Kontrolle frühestens 4 Wochen nach Therapie (PPI vorher pausieren).</li><li>NSAR absetzen oder PPI-Schutz bei Risikopatienten.</li><li>Magenulkus endoskopisch nachkontrollieren, bis abgeheilt.</li><li><b>Chirurgie</b>: Perforation (Übernähung), Blutung nach erfolgloser Endoskopie und Angioembolisation (Umstechung), narbige Stenose.</li></ul>`+
      H.unsicher("Schemata, Dauer und Zeitpunkt der Erfolgskontrolle hier nach allgemeinem Standard; Einzelheiten und Empfehlungsstärken in der S2k-Leitlinie prüfen."),
    stimmt:H.stimmt("Stress und scharfes Essen verursachen Magengeschwüre","meist nicht","Die wichtigsten Ursachen sind H. pylori und NSAR/ASS. Stressulzera kommen vor allem bei Intensivpatienten vor."),
    pruefung:`<ul><li>Ulkus vs. Erosion?</li><li>Wie wirkt ASS ulzerogen?</li><li>Warum Magenulkus biopsieren und kontrollieren?</li></ul>`
  },
  sources:[src("ulkus"), src("wsesUlkus")],
  links:[["notfall","perforation"],["notfall","ogib"],["k","magen-ca"]],
  cards:[{q:"Zwei Hauptursachen des peptischen Ulkus?",a:"Helicobacter pylori und NSAR/ASS."},{q:"Warum muss ein Magenulkus biopsiert und kontrolliert werden?",a:"Um ein ulzeriertes Karzinom nicht zu übersehen."}]
});

fill("k","peritonitis",{
  syn:["Bauchfellentzündung","SBP","sekundäre Peritonitis","intraabdominelle Infektion"],
  s:{
    kurz:`<ul>
      <li><b>Primär</b> (ohne Hohlorganverletzung, z. B. SBP bei Aszites): Antibiotika, keine OP.</li>
      <li><b>Sekundär</b> (Perforation, Insuffizienz, Entzündung): <b>Fokussanierung</b> plus Antibiotika – das Wichtigste.</li>
      <li><b>Tertiär</b>: anhaltend trotz Sanierung, oft resistente Erreger, Pilze.</li>
      <li>Nach erfolgreicher Fokussanierung kurze Antibiotikadauer (etwa 4 Tage).</li>
    </ul>`,
    definition:`<p>Entzündung des Bauchfells, lokal oder diffus. Die sekundäre Peritonitis ist das typische chirurgische Krankheitsbild.</p>`,
    entstehung:`<ol><li>Bakterien und Darminhalt gelangen in die Bauchhöhle.</li><li>Das große Peritoneum reagiert mit Entzündung und Flüssigkeitsaustritt (bis mehrere Liter).</li><li>Mediatoren und Bakterien gehen ins Blut: Sepsis, Multiorganversagen.</li><li>Netz und Darmschlingen versuchen den Herd abzukapseln: Abszess statt diffuser Peritonitis.</li></ol>`,
    klinik:`<p>Schmerz, Abwehrspannung bis brettharter Bauch, Fieber, Darmatonie, Sepsiszeichen.</p>`,
    diagnostik:`<p>CT zur Suche des Herds; Laktat, Entzündungswerte, Blutkulturen; bei Aszites Punktion (SBP: über 250 Granulozyten/µl).</p>`,
    therapie:`<ul><li>Sepsis-Bündel: Kultur, Antibiotika früh, Volumen.</li><li><b>Fokussanierung</b> so früh wie möglich: Übernähung, Resektion, Drainage, Spülung; bei kritischen Patienten Damage Control.</li><li>Antibiotikadauer nach adäquater Sanierung kurz (etwa 4 Tage).</li><li>Relaparotomie nach Bedarf (on demand) statt geplant, wenn möglich.</li></ul>`+H.unsicher("Grundlage ist die internationale WSES-Leitlinie (2017); eine eigene deutsche Peritonitis-Leitlinie gibt es nicht."),
    pruefung:`<ul><li>Primäre, sekundäre, tertiäre Peritonitis?</li><li>Warum ist die Fokussanierung entscheidend?</li></ul>`
  },
  sources:[src("wsesIAI")],
  links:[["notfall","perforation"],["notfall","insuffizienz"],["notfall","akutes-abdomen"]],
  cards:[{q:"Primäre vs. sekundäre Peritonitis?",a:"Primär ohne Hohlorganläsion (z. B. SBP) – Antibiotika; sekundär durch Perforation/Insuffizienz – Fokussanierung + Antibiotika."}]
});

fill("score","atlanta",{
  title:"Revidierte Atlanta-Klassifikation (Pankreatitis)",
  s:{
    kurz:`<p>Teilt die akute Pankreatitis nach <b>Organversagen</b> und <b>Komplikationen</b> in leicht, mittelschwer und schwer ein; beschreibt außerdem die lokalen Flüssigkeits- und Nekroseformen.</p>`,
    tabelle:H.tbl(["Schweregrad","Kriterien"],[
      ["Leicht","Kein Organversagen, keine lokalen oder systemischen Komplikationen"],
      ["Mittelschwer","Vorübergehendes Organversagen (unter 48 h) und/oder lokale oder systemische Komplikationen"],
      ["Schwer","Anhaltendes Organversagen (über 48 h)"]
    ],true)+
    `<p><b>Lokale Ansammlungen:</b></p>`+H.tbl(["Ohne Nekrose","Mit Nekrose"],[
      ["Akute peripankreatische Flüssigkeitsansammlung (bis 4 Wochen)","Akute nekrotische Ansammlung (bis 4 Wochen)"],
      ["Pseudozyste (nach 4 Wochen, abgekapselt)","Walled-off Necrosis (nach 4 Wochen, abgekapselt)"]
    ],true)+
    `<p>Organversagen wird mit dem modifizierten Marshall-Score beurteilt (Atmung, Niere, Kreislauf; ab 2 Punkten).</p>`
  },
  calc:{items:[
    {id:"o",label:"Organversagen",type:"select",opts:[["Keines","0"],["Vorübergehend (unter 48 h)","1"],["Anhaltend (über 48 h)","2"]]},
    {id:"k",label:"Lokale oder systemische Komplikationen",type:"select",opts:[["Nein","0"],["Ja","1"]]}
  ],
  compute:v=>v.o==="2"?"schwer":(v.o==="1"||v.k==="1")?"mittelschwer":"leicht",
  show:r=>r[0].toUpperCase()+r.slice(1),
  interpret:r=>({leicht:"Leichte Pankreatitis: oraler Kostaufbau ab Tag 1, keine Antibiotika.",mittelschwer:"Mittelschwer: engmaschig überwachen, Komplikationen verfolgen.",schwer:"Schwer: Intensivstation, früh enteral, Komplikationen (Nekrose, ACS) suchen."})[r]},
  sources:[{t:"Studie: Banks PA et al. Classification of acute pancreatitis—2012: revision of the Atlanta classification. Gut 2013;62:102–111",u:"https://pubmed.ncbi.nlm.nih.gov/23100216/"}, src("pankreatitis")],
  links:[["k","pankreatitis-akut"]],
  cards:[{q:"Atlanta: Unterschied mittelschwer vs. schwer?",a:"Organversagen unter 48 h (mittelschwer) vs. über 48 h (schwer)."},{q:"Pseudozyste vs. Walled-off Necrosis?",a:"Beide nach 4 Wochen abgekapselt; Pseudozyste ohne, WON mit Nekrose."}]
});

fill("score","bismuth",{
  title:"Bismuth-Corlette-Klassifikation",
  s:{
    kurz:`<p>Teilt <b>perihiläre Gallengangstumoren</b> (Klatskin) nach der Ausdehnung an der Hepatikusgabel ein. Sie hilft bei der Planung der Resektion.</p>`,
    tabelle:H.tbl(["Typ","Ausdehnung","Resektion (vereinfacht)"],[
      ["I","Unterhalb der Hepatikusgabel","Gallengangsresektion, oft mit Leberresektion"],
      ["II","Erreicht die Hepatikusgabel","Gallengangs- und Leberresektion (meist mit Segment 1)"],
      ["IIIa","Zusätzlich rechter Ductus hepaticus","Hemihepatektomie rechts erweitert"],
      ["IIIb","Zusätzlich linker Ductus hepaticus","Hemihepatektomie links erweitert"],
      ["IV","Beide Hepatikusäste bzw. multifokal","Oft nicht resektabel; Transplantation nur in Studien"]
    ],true)+H.unsicher("Die Resektionsangaben sind vereinfacht und keine Leitlinienempfehlung; die S3-Leitlinie empfiehlt die Resektion, wenn R0 möglich erscheint.")
  },
  sources:[{t:"Studie: Bismuth H, Corlette MB. Intrahepatic cholangioenteric anastomosis in carcinoma of the hilus of the liver. Surg Gynecol Obstet 1975;140:170–178",u:"https://pubmed.ncbi.nlm.nih.gov/1079096/"}, src("hcc")],
  links:[["k","klatskin"]],
  cards:[{q:"Bismuth IIIa?",a:"Hepatikusgabel plus rechter Ductus hepaticus."}]
});
