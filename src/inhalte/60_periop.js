// Perioperativ-Block
fill("periop","eras",{
  syn:["Fast Track","multimodales perioperatives Management","mPOM","POMGAT"],
  s:{
    kurz:`<ul>
      <li>Onkologische Kolon-, Rektum- und Pankreaschirurgie soll in ein <b>multimodales perioperatives Konzept</b> eingebettet sein.</li>
      <li><b>Vor der OP:</b> Nüchternheit kurz halten (klare Flüssigkeit bis 2 h, leichte Kost bis 6 h), Kohlenhydratdrink, keine selektive Darmdekontamination; wenn Darmvorbereitung, dann mechanisch plus orale Antibiotika.</li>
      <li><b>Während:</b> minimalinvasiv wo möglich, bilanzierte Flüssigkeit, Wärmeerhalt; Periduralkatheter nach offener Tumor-OP, TAP-Block nach minimalinvasiver.</li>
      <li><b>Nach der OP:</b> Magensonde am OP-Ende entfernen, <b>keine Drainage</b> nach kolorektaler Resektion, Blasenkatheter innerhalb von 24 h ziehen, früh essen und mobilisieren.</li>
    </ul>`,
    inhalt:`<p><b>Warum es wirkt:</b> Operation, Hunger, Schmerz, Opioide, Liegen und Schläuche verstärken die Stressreaktion des Körpers (Insulinresistenz, Katabolie, Darmatonie, Muskelabbau). ERAS reduziert jeden dieser Faktoren ein wenig; zusammen sinken Komplikationen und Liegedauer.</p>`+
      H.tbl(["Phase","Maßnahme","Leitlinie"],[
        ["Vor der OP","Körperliche Aktivität, ausgewogene Ernährung, Noxen meiden; intensivierte multimodale Prähabilitation nicht generell","POMGAT"],
        ["Vor der OP","Klare Flüssigkeit bis 2 h, leichte Kost bis 6 h vor Narkose","S3 Ernährung (A)"],
        ["Vor der OP","Kohlenhydrat-Loading vor großer Bauch-OP (nicht bei schwerem Diabetes, Gastroparese)","S3 Ernährung (B)"],
        ["Vor der OP","Keine selektive Darmdekontamination; wenn Darmvorbereitung, dann kombiniert mechanisch + oral antibiotisch","POMGAT (B)"],
        ["Während","Periduralanalgesie nach offener onkologischer Bauch-OP; TAP-Block nach minimalinvasiver","POMGAT (B / 0)"],
        ["Nach der OP","Magensonde am Ende einer kolorektalen Resektion entfernen","POMGAT (EK)"],
        ["Nach der OP","Keine Drainage nach kolorektaler Resektion","POMGAT (A)"],
        ["Nach der OP","Blasenkatheter innerhalb von 24 h entfernen (bis 3 Tage bei Risiko für Harnverhalt)","POMGAT"],
        ["Nach der OP","Früh oral/enteral ernähren","S3 Ernährung (A)"],
        ["Nach der OP","Frühe Mobilisation","POMGAT (EK)"]
      ],true)+
      H.unsicher("Punkte wie PONV-Prophylaxe, zielgerichtete Flüssigkeitstherapie, Hypothermievermeidung und Kaugummi gehören zum klassischen ERAS-Bündel. Ihre Grade in POMGAT waren in der abgerufenen Zusammenfassung nicht enthalten."),
    stimmt:H.stimmt("Ab Mitternacht nüchtern","stimmt nicht","Klare Flüssigkeit ist bis 2 Stunden, leichte Kost bis 6 Stunden vor der Narkose erlaubt (A).")+
      H.stimmt("Nach Darmresektion erst essen, wenn Winde abgehen","stimmt nicht","Früher oraler Kostaufbau wird empfohlen (A); er fördert die Darmfunktion.")+
      H.stimmt("Eine Drainage zeigt die Insuffizienz früh an","nicht belegt","Nach kolorektaler Resektion soll keine Drainage eingelegt werden (A)."),
    pruefung:`<ul><li>Nennen Sie fünf ERAS-Elemente und begründen Sie sie.</li><li>Wann darf der Patient vor der OP zuletzt trinken?</li></ul>`
  },
  sources:[src("pomgat"), src("pomgatDAE"), src("ernaehrung")],
  links:[["periop","ernaehrung"],["periop","drainagen"],["periop","abx"],["periop","thrombose"]],
  cards:[
    {q:"Nüchternheit vor Narkose laut S3 Ernährung?",a:"Klare Flüssigkeit bis 2 h, leichte feste Kost bis 6 h (A)."},
    {q:"Drainage nach kolorektaler Resektion?",a:"Soll nicht eingelegt werden (A)."},
    {q:"Darmvorbereitung vor Kolonchirurgie – wenn, dann wie?",a:"Kombiniert mechanisch und oral antibiotisch (B); keine selektive Darmdekontamination (B)."},
    {q:"Blasenkatheter nach kolorektaler Resektion entfernen wann?",a:"Innerhalb von 24 Stunden (bis 3 Tage bei Risiko für Harnverhalt)."}
  ],
  quiz:[{q:"Welche Maßnahme gehört NICHT zu ERAS nach kolorektaler Resektion?",o:["Früher Kostaufbau","Routinemäßige Drainage","Frühe Mobilisation","Frühes Ziehen des Blasenkatheters"],c:1,e:"Nach kolorektaler Resektion soll keine Drainage eingelegt werden (A)."}]
});

fill("periop","abx",{
  syn:["PAP","perioperative Antibiotikaprophylaxe","Cefazolin","Cefuroxim"],
  s:{
    kurz:`<ul>
      <li><b>Zeitpunkt:</b> 30–60 Minuten vor dem Hautschnitt.</li>
      <li><b>Einmalgabe</b> reicht meist; <b>nachdosieren</b>, wenn die OP länger als die doppelte Halbwertszeit dauert oder bei Blutverlust über 1,5 l.</li>
      <li><b>Dauer:</b> in der Regel nicht über 24 Stunden, meist Ende mit OP-Ende.</li>
      <li><b>Viszeralchirurgie:</b> PAP bei Appendektomie, Cholezystektomie, oberem GI, Leber/Pankreas/Galle, kolorektal (dort zusätzlich orale Prophylaxe vor großen Eingriffen); Hernie mit Netz offen ja, ohne Netz nein.</li>
      <li>Adipositas: Dosis anpassen. Penicillinallergie: abklären, dann Alternativen.</li>
    </ul>`,
    inhalt:`<p><b>Prinzip:</b> Das Antibiotikum soll zum Zeitpunkt des Schnitts und während der OP in ausreichender Konzentration im Gewebe sein. Danach bringt es keinen Vorteil mehr, sondern fördert Resistenzen und Clostridioides difficile.</p>
      <p><b>Wundklassen nach Cruse:</b> sauber, sauber-kontaminiert, kontaminiert, manifest infiziert. Die Indikation richtet sich nach Kontaminationsklasse und Patientenrisiko. Bei manifester Infektion handelt es sich um Therapie, nicht um Prophylaxe.</p>`+
      H.tbl(["Eingriff","PAP","Grad"],[
        ["Appendektomie","Ja","A"],["Cholezystektomie offen und laparoskopisch","Ja","A"],
        ["Oberer GI, Leber, Pankreas, Gallenwege","Ja","A"],
        ["Kolorektal","Ja; bei ausgedehnten Eingriffen zusätzlich oral 1–2 Tage vorher","A"],
        ["Hernie offen mit Netz","Ja","B"],["Leistenhernie ohne Netz","Nein","B"]
      ],true)+
      `<p><b>Substanzen</b> (je nach Hausstandard): z. B. Cefazolin oder Cefuroxim, im Darmbereich plus Metronidazol; Ampicillin/Sulbactam. Bei über 100–120 kg Cefazolin 3 g bzw. Cefuroxim und Metronidazol doppelt. Bei bestätigter Penicillin-/Cephalosporinallergie Alternativen (z. B. kolorektal Ciprofloxacin + Metronidazol).</p>`+
      H.unsicher("Dosierungen und Präparate nach Fachinformation und Hausstandard; die Tabelle vereinfacht die Leitlinienempfehlungen."),
    stimmt:H.stimmt("Sicherheitshalber 3 Tage weitergeben","stimmt nicht","Die PAP soll 24 Stunden nicht überschreiten; eine Verlängerung bringt keinen Vorteil (A).")+
      H.stimmt("Die Antibiose läuft, wenn der Patient im OP ankommt – das reicht","nicht unbedingt","Entscheidend ist der Zeitpunkt: 30–60 Minuten vor dem Schnitt. Bei langen Operationen nachdosieren."),
    pruefung:`<ul><li>Wann geben Sie die PAP, wie lange?</li><li>Wann dosieren Sie nach?</li><li>Wundklassen nach Cruse?</li></ul>`
  },
  sources:[src("pap")],
  links:[["periop","eras"],["periop","wunde"]],
  cards:[{q:"PAP: Zeitpunkt der ersten Gabe?",a:"30–60 Minuten vor dem Hautschnitt."},{q:"PAP: wann nachdosieren?",a:"OP länger als 2 Halbwertszeiten (A) oder Blutverlust über 1,5 l."},{q:"PAP bei Leistenhernie ohne Netz?",a:"Nein (B)."}],
  quiz:[{q:"Maximale Dauer der perioperativen Antibiotikaprophylaxe in der Regel?",o:["Einmalig, max. 24 Stunden","3 Tage","5 Tage","Bis zur Entlassung"],c:0,e:"Die PAP soll 24 Stunden nicht überschreiten (A)."}]
});

fill("periop","thrombose",{
  syn:["VTE-Prophylaxe","Heparin","NMH","Thromboembolie"],
  s:{
    kurz:`<ul>
      <li><b>Alle Patienten:</b> Basismaßnahmen – frühe Mobilisation, Bewegungsübungen, ausreichend Flüssigkeit.</li>
      <li><b>Mittleres und hohes Risiko:</b> medikamentöse Prophylaxe (meist niedermolekulares Heparin), wenn keine Kontraindikation besteht.</li>
      <li>Kann nicht medikamentös behandelt werden: <b>intermittierende pneumatische Kompression</b> bevorzugt vor Strümpfen.</li>
      <li>Große Tumoroperationen in Bauch und Becken zählen zum <b>hohen Risiko</b>; oft verlängerte Prophylaxe.</li>
    </ul>`,
    inhalt:`<p><b>Virchow-Trias:</b> Stase (Liegen, Narkose), Endothelschaden (OP), Hyperkoagulabilität (Tumor, Entzündung, Hormone) – nach großen Bauchoperationen kommen alle drei zusammen.</p>`+
      H.tbl(["Risiko","Beispiele (operativ)","Maßnahme"],[
        ["Niedrig","Kleine Operationen","Basismaßnahmen"],
        ["Mittel","Längere Operationen","Basismaßnahmen + medikamentös"],
        ["Hoch","Größere Bauch- und Beckenoperationen bei Tumor oder Entzündung; große Eingriffe in Körperhöhlen","Basismaßnahmen + medikamentös; ggf. verlängert"]
      ],true)+
      `<p>Zusätzlich zählen patienteneigene Risiken: frühere Thrombose, Tumor, Alter, Adipositas, Thrombophilie, Hormontherapie, Immobilität.</p>`+
      H.unsicher("Der Teil der neuen Leitlinie (Version 4.0, 2026) zu Bauch- und Beckeneingriffen, Beginn und Dauer der Prophylaxe war im abgerufenen Text nicht sichtbar. Üblich ist eine verlängerte Prophylaxe über etwa 4 Wochen nach großen abdominellen/pelvinen Tumoroperationen; bitte in Kapitel 12.4 der Langfassung prüfen."),
    stimmt:H.stimmt("Thrombosestrümpfe reichen für alle","stimmt nicht","Bei mittlerem und hohem Risiko soll medikamentös behandelt werden (A). Wenn das nicht geht, ist die intermittierende pneumatische Kompression den Strümpfen vorzuziehen (A)."),
    pruefung:`<ul><li>Virchow-Trias?</li><li>Risikokategorien und Maßnahmen?</li><li>Was tun bei Kontraindikation gegen Heparin?</li><li>Wann an HIT denken?</li></ul>`,
    leitlinie:H.rec("B","Basismaßnahmen (Frühmobilisation, Übungen) für alle Patienten.","Empfehlung 3.1")+
      H.rec("A","Mittleres und hohes Risiko: medikamentöse Prophylaxe, sofern keine Kontraindikation.","")+
      H.rec("A","Ohne medikamentöse Prophylaxe bei mittlerem/hohem Risiko: intermittierende pneumatische Kompression statt Strümpfe.","")
  },
  sources:[src("vte")],
  links:[["periop","eras"]],
  cards:[{q:"VTE-Prophylaxe bei mittlerem/hohem Risiko?",a:"Medikamentös (A) plus Basismaßnahmen; bei Kontraindikation IPK statt Strümpfen (A)."},{q:"Virchow-Trias?",a:"Stase, Endothelschaden, Hyperkoagulabilität."}]
});

fill("periop","ernaehrung",{
  syn:["NRS 2002","Mangelernährung","Immunonutrition","parenterale Ernährung"],
  s:{
    kurz:`<ul>
      <li><b>Screening</b> bei Aufnahme, z. B. mit NRS 2002 (ab 3 Punkten Risiko).</li>
      <li><b>Hohes Risiko</b> u. a.: BMI unter 18,5, Gewichtsverlust über 10–15 % in 6 Monaten, Albumin unter 30 g/l (ohne Leber-/Nierenerkrankung).</li>
      <li>Schwer Mangelernährte: Ernährungstherapie vor der OP (7–10 Tage; bei Neoadjuvanz 4–6 Wochen mit Prähabilitation).</li>
      <li>Nüchternheit kurz, Kohlenhydratdrink; <b>nach der OP früh essen</b>.</li>
      <li>Parenteral ergänzen, wenn enteral länger als 7 Tage unter 50 % des Bedarfs.</li>
    </ul>`,
    inhalt:`<p><b>Warum es zählt:</b> Mangelernährung verschlechtert Wundheilung, Immunabwehr und Muskelkraft; Komplikationen und Sterblichkeit steigen. Nach der OP verbraucht der Körper mehr Eiweiß.</p>
      <ul>
        <li>Screening bei Aufnahme (NRS 2002 validiert).</li>
        <li>Klare Flüssigkeit bis 2 h, leichte Kost bis 6 h vor der Narkose (A).</li>
        <li>Kohlenhydrat-Loading vor großen elektiven Bauch-OPs (B); nicht bei schwerem Diabetes oder Gastroparese.</li>
        <li>Immunonutrition bei großer Tumorchirurgie möglich (0).</li>
        <li>Früher oraler/enteraler Kostaufbau (A); Vorsicht bei Älteren nach oberem GI und Pankreas.</li>
        <li>Supplementierende parenterale Ernährung so früh wie möglich, wenn enteral kontraindiziert (A); peripher bei erwarteten 4–7 Tagen (0); ZVK nur, wenn die Dauer es rechtfertigt (A).</li>
        <li>Nach Ösophagusresektion enteral innerhalb von 24 h (EK, S3 Ösophagus); bei schwerer Mangelernährung vor der OP ernähren, auch wenn die OP verschoben werden muss (A, S3 Ösophagus).</li>
      </ul>`+H.unsicher("Die Angaben zur Ernährungsleitlinie stammen aus der Konsultationsfassung 2023; die endgültige Fassung bitte bei der AWMF prüfen."),
    stimmt:H.stimmt("Albumin ist der beste Ernährungsmarker","nur bedingt","Albumin sinkt auch bei Entzündung und Leber-/Nierenerkrankung; die Leitlinie mahnt zu vorsichtiger Deutung."),
    pruefung:`<ul><li>Kriterien eines hohen metabolischen Risikos?</li><li>Wann parenteral ernähren?</li></ul>`
  },
  sources:[src("ernaehrung"), src("oesophagus")],
  links:[["periop","eras"]],
  cards:[{q:"NRS 2002 – ab wie vielen Punkten Risiko?",a:"Ab 3 Punkten."},{q:"Wann ergänzend parenteral ernähren?",a:"Wenn oral/enteral länger als 7 Tage unter 50 % des Bedarfs gedeckt wird (bzw. sofort, wenn enteral kontraindiziert)."}]
});

fill("periop","drainagen",{
  syn:["Magensonde","Blasenkatheter","Drainage","Easy-Flow"],
  s:{
    kurz:`<ul>
      <li><b>Kolorektal:</b> keine Drainage (A); Magensonde am OP-Ende entfernen; Blasenkatheter innerhalb von 24 h.</li>
      <li><b>Pankreas:</b> gezielte Drainage möglich (0); früh entfernen (innerhalb 4 Tagen), wenn keine Fistel.</li>
      <li><b>Leistenhernie, Schilddrüse (ohne Neck Dissection):</b> keine Routine-Drainage.</li>
      <li>Jeder Schlauch ist ein Infektionsweg und behindert die Mobilisation – nur mit klarer Indikation, so kurz wie möglich.</li>
    </ul>`,
    inhalt:`<p><b>Drainagen</b> sollen Flüssigkeit ableiten oder Komplikationen früh anzeigen. Für viele Eingriffe ist kein Nutzen belegt; sie können Schmerzen, Infektionen und Liegezeit erhöhen.</p>
      <p><b>Drainagesekret deuten:</b> trüb oder kotig (Insuffizienz), gallig (Galleleck), milchig (Chylus), blutig in großer Menge (Nachblutung), Amylase deutlich über dem Serumwert (Pankreasfistel).</p>
      <p><b>Magensonde:</b> Entlastung bei Ileus, Erbrechen, Magenausgangsstenose; nach kolorektaler Resektion nicht routinemäßig.</p>
      <p><b>Blasenkatheter:</b> zur Bilanz bei großen Eingriffen; so früh wie möglich entfernen (Harnwegsinfekt).</p>`,
    stimmt:H.stimmt("Drainage raus erst, wenn sie trocken ist","nicht zwingend","Nach Pankreasresektion wird die frühe Entfernung innerhalb von 4 Tagen ohne Fistel empfohlen; bei vielen Eingriffen braucht es gar keine Drainage."),
    pruefung:`<ul><li>Wie erkennen Sie eine Pankreasfistel an der Drainage?</li><li>Wann ist eine Drainage nach kolorektaler Resektion indiziert?</li></ul>`
  },
  sources:[src("pomgat"), src("pomgatDAE"), src("herniasurge")],
  links:[["periop","eras"],["op","whipple"]],
  cards:[{q:"Drainage nach Pankreasresektion – wann entfernen?",a:"Früh, innerhalb von 4 Tagen, wenn keine Fistel (0)."}]
});

fill("periop","wunde",{
  syn:["Wundinfektion","SSI","Wundheilung","Unterdrucktherapie"],
  s:{
    kurz:`<ul>
      <li><b>Vorbeugen:</b> Haare nur wenn nötig und dann mit Clipper kürzen, nicht rasieren; alkoholische Hautantiseptik; PAP richtig dosiert; Normothermie; Blutzucker im Zielbereich.</li>
      <li><b>Verband</b> nach OP steril, nicht zu früh wechseln.</li>
      <li><b>Wundinfektion:</b> Wunde eröffnen, spülen, offen behandeln; Antibiotika nur bei Ausbreitung oder systemischen Zeichen.</li>
    </ul>`,
    inhalt:`<p><b>Wundheilung</b> in drei Phasen: Entzündung (Tag 1–3), Proliferation (Granulation, ab etwa Tag 3), Umbau (Wochen bis Monate). Primäre Heilung bei adaptierten Rändern; sekundäre Heilung bei offener Wunde über Granulation.</p>
      <p><b>Wundinfektion</b> (Surgical Site Infection): oberflächlich (Haut, Subkutis), tief (Faszie, Muskel), Organ/Raum (z. B. Abszess). Typisch um den 5.–7. Tag: Rötung, Überwärmung, Schmerz, Sekret.</p>
      <p><b>Risikofaktoren:</b> Diabetes, Rauchen, Adipositas, Immunsuppression, Mangelernährung, lange OP, Kontaminationsklasse.</p>
      <p><b>Unterdrucktherapie</b> (NPWT) bei großen offenen Wunden oder offenem Abdomen; prophylaktisch auf genähten Wunden bei hohem Risiko möglich.</p>`+
      H.unsicher("Die Einzelheiten zur Prävention folgen der KRINKO-Empfehlung und allgemeinem Standard; Grade sind hier nicht angegeben."),
    stimmt:H.stimmt("Vor der OP rasieren ist hygienisch","stimmt nicht","Rasieren verletzt die Haut und erhöht Infektionen. Wenn nötig, Haare mit Clipper kürzen."),
    pruefung:`<ul><li>Einteilung der Wundinfektionen?</li><li>Maßnahmen zur Vorbeugung?</li><li>Behandlung einer oberflächlichen Wundinfektion?</li></ul>`
  },
  sources:[src("krinko"), src("pap")],
  links:[["periop","abx"],["notfall","platzbauch"]],
  cards:[{q:"Haarentfernung vor OP?",a:"Nur wenn nötig, mit Clipper kürzen – nicht rasieren."},{q:"Behandlung der oberflächlichen Wundinfektion?",a:"Wunde eröffnen, spülen, offen behandeln; Antibiotika nur bei Ausbreitung/systemischen Zeichen."}]
});

fill("periop","stomaversorgung",{
  syn:["Ileostoma","Kolostoma","Stomatherapie"],
  s:{
    kurz:`<ul>
      <li><b>Vor der OP:</b> Stomaposition mit dem Patienten im Sitzen, Stehen und Liegen anzeichnen (Stomatherapie); im Rektusmuskel, nicht in Falten, Narben oder am Gürtel.</li>
      <li><b>Ileostoma</b> prominent (etwa 2 cm) wegen aggressivem Dünndarmsekret; <b>Kolostoma</b> fast hautnivellig.</li>
      <li>Nach der OP: Durchblutung (Farbe), Fördermenge, Haut prüfen; bei Ileostoma auf <b>High Output</b> und Austrocknung achten.</li>
    </ul>`,
    inhalt:`<ul>
      <li><b>Ileostoma</b> (meist rechter Unterbauch): flüssig, enzymreich – Hautschäden, Flüssigkeits- und Elektrolytverlust; High Output ab etwa 1,5–2 l/Tag.</li>
      <li><b>Kolostoma</b> (meist linker Unterbauch): geformter Stuhl, weniger Hautprobleme.</li>
      <li><b>Frühkomplikationen:</b> Ischämie/Nekrose (dunkel, schwarz), Retraktion, Hautschäden, High Output.</li>
      <li><b>Spätkomplikationen:</b> parastomale Hernie (häufig), Prolaps, Stenose.</li>
      <li><b>Rückverlagerung</b> eines protektiven Ileostomas nach Kontrolle der Anastomose (Endoskopie, ggf. Kontrastmitteleinlauf).</li>
    </ul>`+H.unsicher("Eine eigene AWMF-Leitlinie zur Stomaversorgung gibt es nicht; die Angaben folgen allgemeinem chirurgischen und stomatherapeutischen Standard."),
    stimmt:H.stimmt("Ein dunkles Stoma am 1. Tag ist normal","nicht unbedingt","Ein dunkles oder schwarzes Stoma ist ischämieverdächtig. Mit einem Röhrchen und Licht die Tiefe der Ischämie prüfen; reicht sie unter die Faszie, muss revidiert werden."),
    pruefung:`<ul><li>Unterschiede Ileostoma und Kolostoma?</li><li>Komplikationen eines Stomas?</li><li>Warum wird das Ileostoma prominent angelegt?</li></ul>`
  },
  sources:[],
  links:[["op","stoma"],["op","tme"]],
  cards:[{q:"Warum wird ein Ileostoma prominent angelegt?",a:"Dünndarmsekret ist flüssig und enzymreich; die Prominenz schützt die Haut."},{q:"Häufigste Spätkomplikation eines Stomas?",a:"Parastomale Hernie."}]
});

fill("periop","aufklaerung",{
  syn:["Einwilligung","Patientenrechtegesetz","630e"],
  s:{
    kurz:`<ul>
      <li><b>Mündlich</b>, durch eine Person mit der nötigen Ausbildung, <b>rechtzeitig</b> vor dem Eingriff.</li>
      <li>Inhalt: Art, Umfang, Durchführung, zu erwartende Folgen und <b>Risiken</b>, Notwendigkeit, Dringlichkeit, Eignung, Erfolgsaussichten und <b>Alternativen</b>.</li>
      <li>Verständlich; ergänzend Unterlagen in Textform möglich. Der Patient bekommt <b>Abschriften</b> der Unterlagen, die er unterschrieben hat.</li>
      <li>Typische Risiken auch dann, wenn sie selten sind.</li>
    </ul>`,
    inhalt:`<p>Grundlage ist das <b>Patientenrechtegesetz</b> (§ 630e BGB). Die Einwilligung ist nur wirksam, wenn der Patient vorher ordnungsgemäß aufgeklärt wurde (§ 630d BGB).</p>
      <ul>
        <li><b>Rechtzeitig:</b> so, dass der Patient seine Entscheidung wohlüberlegt treffen kann; bei elektiven Eingriffen nicht erst am OP-Tag.</li>
        <li><b>Alternativen</b> nennen, wenn mehrere gleichermaßen übliche Methoden zu unterschiedlichen Belastungen, Risiken oder Heilungschancen führen (z. B. Antibiotika statt Appendektomie, Radiojod statt Thyreoidektomie, Lichtenstein vs. TAPP).</li>
        <li><b>Ausnahmen:</b> unaufschiebbare Maßnahmen oder ausdrücklicher Verzicht des Patienten.</li>
        <li><b>Nicht einwilligungsfähige Patienten:</b> Aufklärung des Berechtigten (Betreuer, Bevollmächtigter); der Patient wird seinem Verständnis entsprechend einbezogen.</li>
        <li><b>Dokumentation</b> in der Patientenakte.</li>
      </ul>`+H.unsicher("Dies ist eine vereinfachte Darstellung der Rechtslage und keine Rechtsberatung."),
    stimmt:H.stimmt("Der Aufklärungsbogen ist die Aufklärung","stimmt nicht","Entscheidend ist das mündliche Gespräch; der Bogen ergänzt und dokumentiert es.")+
      H.stimmt("Seltene Risiken muss man nicht erwähnen","stimmt nicht","Typische Risiken eines Eingriffs müssen genannt werden, auch wenn sie selten sind, wenn sie die Lebensführung schwer belasten würden (z. B. Rekurrensparese bei Schilddrüsen-OP)."),
    pruefung:`<ul><li>Was gehört nach § 630e BGB in eine Aufklärung?</li><li>Wer darf aufklären?</li><li>Wie gehen Sie bei einem nicht einwilligungsfähigen Patienten vor?</li></ul>`
  },
  sources:[src("bgb")],
  links:[["periop","eras"]],
  cards:[{q:"Drei formale Anforderungen an die Aufklärung nach § 630e BGB?",a:"Mündlich, durch befähigte Person, rechtzeitig; dazu Abschriften unterschriebener Unterlagen aushändigen."}]
});
