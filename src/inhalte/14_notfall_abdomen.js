// Inhaltsblock 1: Akutes Abdomen, Ileus
fill("notfall","akutes-abdomen",{
  s:{
    kurz:`<ul>
      <li><b>Akutes Abdomen</b> ist eine Arbeitsdiagnose: plötzlicher starker Bauchschmerz, Abwehrspannung, oft gestörte Darmtätigkeit und Kreislauf.</li>
      <li><b>Erst stabilisieren:</b> ABCDE, Zugänge, Volumen, Schmerztherapie, Labor einschließlich Laktat.</li>
      <li><b>Schnell entscheiden:</b> Braucht der Patient sofort eine Operation (freie Luft mit Peritonitis, instabil bei Blutung, Ischämie)?</li>
      <li><b>Bildgebung:</b> Sonografie am Bett früh; bei unklarem oder schwerem Bild CT mit Kontrastmittel.</li>
      <li>Immer bedenken: Schwangerschaft, Herzinfarkt, Aortenaneurysma, Mesenterialischämie.</li>
    </ul>`,
    definition:`<p>Unter akutem Abdomen fasst man akut einsetzende, starke Bauchschmerzen mit Zeichen der Peritonealreizung und oft gestörtem Allgemeinzustand zusammen. Es ist keine Diagnose, sondern ein Notfall, der rasch abgeklärt werden muss, weil viele Ursachen zeitkritisch sind.</p>`,
    anatomie:`<p>Die Schmerzlage gibt einen ersten Hinweis:</p>`+
      H.tbl(["Region","Häufige Ursachen"],[
        ["Rechter Oberbauch","Cholezystitis, Cholangitis, Ulkus, Leberabszess, basale Pneumonie"],
        ["Epigastrium","Ulkus, Pankreatitis, Herzinfarkt, Aortenaneurysma"],
        ["Linker Oberbauch","Milzverletzung oder -infarkt, Pankreatitis"],
        ["Rechter Unterbauch","Appendizitis, Morbus Crohn, gynäkologische Ursachen, Harnstein"],
        ["Linker Unterbauch","Divertikulitis, gynäkologische Ursachen, Harnstein"],
        ["Diffus","Peritonitis, Ileus, Mesenterialischämie, rupturiertes Aortenaneurysma"]
      ],true),
    entstehung:`<p>Bauchschmerz entsteht auf drei Wegen. Daraus erklärt sich das Bild:</p>
      <ol>
        <li><b>Viszeraler Schmerz</b> (Dehnung oder Krampf eines Hohlorgans): dumpf, schlecht lokalisierbar, in der Mitte, oft kolikartig mit Übelkeit. Beispiel: früher Ileus, Gallenkolik.</li>
        <li><b>Somatischer Schmerz</b> (Reizung des parietalen Peritoneums): scharf, genau lokalisierbar, verstärkt sich bei Bewegung und Erschütterung. Der Patient liegt still. Beispiel: Peritonitis.</li>
        <li><b>Übertragener Schmerz</b>: Organ und Hautregion teilen sich Rückenmarkssegmente. Beispiel: Schulterschmerz bei Gallenblase oder Zwerchfellreizung.</li>
      </ol>
      <p><b>Warum der Kreislauf kippt:</b> Bei Peritonitis und Ileus verliert der Körper Flüssigkeit in den Bauchraum und in die Darmwand (dritter Raum). Bakterien und Gifte gelangen ins Blut. Es folgen Volumenmangel und Sepsis.</p>`,
    klinik:`<ul>
      <li>Starker Schmerz, Abwehrspannung bis zum „brettharten“ Bauch, Loslass- und Erschütterungsschmerz.</li>
      <li>Übelkeit, Erbrechen, Stuhl- und Windverhalt.</li>
      <li>Fieber, Tachykardie, Hypotonie, Bewusstseinsstörung als Zeichen der Sepsis.</li>
      <li><b>Warnzeichen:</b> Schmerz stärker als der Befund (Mesenterialischämie), Schmerz mit Ausstrahlung in den Rücken und Schock (Aortenaneurysma), schmerzfreies Intervall nach plötzlichem Schmerz (Perforation).</li>
    </ul>`,
    diagnostik:`<ol>
      <li><b>Vitalparameter</b>, kurze Anamnese (Beginn, Verlauf, Voroperationen, Medikamente wie Antikoagulanzien, Steroide, NSAR), Untersuchung einschließlich Bruchpforten und rektaler Untersuchung.</li>
      <li><b>Labor:</b> Blutbild, CRP, Elektrolyte, Nierenwerte, Leberwerte, Lipase, Gerinnung, <b>Laktat</b>, Blutgruppe; Urinstix; Schwangerschaftstest bei Frauen im gebärfähigen Alter.</li>
      <li><b>EKG</b> und Troponin bei Oberbauchschmerz, um einen Herzinfarkt nicht zu übersehen.</li>
      <li><b>Sonografie</b> am Bett: freie Flüssigkeit, Gallenblase, Harnstau, Aorta, Darmschlingen.</li>
      <li><b>CT mit Kontrastmittel</b> bei unklarem Befund oder schwerem Bild. Freie Luft, Ileus, Ischämie, Abszess und Aneurysma lassen sich damit meist klären.</li>
    </ol>`+
      H.unsicher("Für das akute Abdomen als Ganzes gibt es keine deutsche AWMF-Leitlinie. Die Schritte hier folgen den Leitlinien der Einzelkrankheiten (Appendizitis, Galle, Divertikulitis, Ileus) und allgemeiner chirurgischer Praxis."),
    klassifikation:`<p>Eine eigene Einteilung gibt es nicht. Hilfreich ist die Frage nach der <b>Dringlichkeit</b>:</p>`+
      H.tbl(["Dringlichkeit","Beispiele"],[
        ["Sofort (Minuten)","Rupturiertes Aortenaneurysma, intraabdominelle Blutung mit Schock"],
        ["Sehr dringlich (Stunden)","Freie Perforation mit Peritonitis, Mesenterialischämie, Strangulationsileus, inkarzerierte Hernie"],
        ["Dringlich (bis etwa 24 h)","Unkomplizierte Appendizitis, akute Cholezystitis"],
        ["Zunächst konservativ","Unkomplizierte Divertikulitis, Adhäsionsileus ohne Strangulation, leichte Pankreatitis"]
      ],true),
    therapie:`<ul>
      <li><b>Stabilisieren:</b> Volumen, Sauerstoff, Schmerztherapie, Magensonde bei Erbrechen oder Ileus, Blasenkatheter zur Bilanz.</li>
      <li><b>Sepsis:</b> Blutkulturen und Antibiotika früh, Fokussanierung so schnell wie möglich.</li>
      <li><b>Schmerztherapie</b> nicht zurückhalten.</li>
      <li>Je nach Ursache: Operation, Intervention (Drainage, Endoskopie, Angiografie) oder konservative Therapie mit engmaschiger Kontrolle.</li>
      <li>Bei unklarem Befund und Verschlechterung: diagnostische Laparoskopie oder Laparotomie.</li>
    </ul>`,
    komplikationen:`<p>Sepsis, Multiorganversagen, abdominelles Kompartmentsyndrom, Tod. Das Risiko steigt mit jeder Stunde, in der eine Perforation oder Ischämie unbehandelt bleibt.</p>`,
    nachsorge:`<p>Abhängig von der Ursache, siehe jeweiliges Kapitel.</p>`,
    stimmt:
      H.stimmt("Keine Schmerzmittel, bis die Diagnose steht","stimmt nicht","Eine angemessene Schmerztherapie verschleiert die Diagnose nicht. Sie gehört zur Erstversorgung.")+
      H.stimmt("Normales Laktat schließt eine Mesenterialischämie aus","stimmt nicht","Laktat steigt oft erst spät. Bei passendem Verdacht ist die CT-Angiografie entscheidend.")+
      H.stimmt("Ältere Patienten mit wenig Befund haben nichts Ernstes","gefährlich","Bei Älteren, Immunsupprimierten und unter Steroiden sind die Zeichen oft schwach, obwohl eine Perforation oder Ischämie vorliegt."),
    pruefung:`<ul>
      <li>Wie gehen Sie strukturiert bei einem Patienten mit akutem Abdomen vor?</li>
      <li>Welche nicht chirurgischen Ursachen müssen Sie ausschließen? (Herzinfarkt, Pneumonie, diabetische Ketoazidose, Porphyrie, Harnstein, Schwangerschaft.)</li>
      <li>Woran denken Sie bei Schmerz, der stärker ist als der Untersuchungsbefund?</li>
    </ul>`,
    leitlinie:`<p>Für das akute Abdomen insgesamt gibt es keine deutsche Leitlinie. Für die Ursachen gelten die jeweiligen Leitlinien:</p>
      <ul>
        <li>Appendizitis: S1-Leitlinie (088-011)</li>
        <li>Gallensteine und Cholezystitis: S3-Leitlinie (021-008)</li>
        <li>Divertikulitis: S3-Leitlinie (021-020)</li>
        <li>Adhäsionsileus: internationale WSES-Leitlinie</li>
      </ul>`
  },
  sources:[src("appendizitis"), src("galle"), src("divertikel"), src("wsesIleus"),
    {t:"Studie: Manterola C et al. Analgesia in patients with acute abdominal pain. Cochrane Database Syst Rev 2011;(1):CD005660",u:"https://pubmed.ncbi.nlm.nih.gov/21249672/"}],
  links:[["k","appendizitis"],["k","cholezystolithiasis"],["k","divertikulitis"],["notfall","ileus"],["notfall","perforation"],["notfall","mesenterialischaemie"],["notfall","inkarzeration"]],
  cards:[
    {q:"Akutes Abdomen: Welche Laborwerte dürfen nicht fehlen?",a:"Blutbild, CRP, Elektrolyte, Niere, Leber, Lipase, Gerinnung, Laktat, Blutgruppe; Urin; Schwangerschaftstest bei Frauen."},
    {q:"Schmerz stärker als der Befund – woran denken?",a:"Akute Mesenterialischämie."},
    {q:"Viszeraler vs. somatischer Schmerz?",a:"Viszeral: dumpf, mittig, schlecht lokalisierbar. Somatisch: scharf, lokalisiert, Bewegung verstärkt."}
  ],
  quiz:[{q:"Welche Untersuchung gehört bei Oberbauchschmerz immer dazu, auch wenn er chirurgisch wirkt?",o:["Gastroskopie","EKG","Koloskopie","Röntgen der LWS"],c:1,e:"Ein Herzinfarkt kann sich als Oberbauchschmerz zeigen."}]
});

fill("notfall","ileus",{
  s:{
    kurz:`<ul>
      <li><b>Mechanisch</b> (Hindernis) oder <b>paralytisch</b> (Darm bewegt sich nicht).</li>
      <li>Häufigste Ursache des Dünndarmileus: <b>Verwachsungen</b>; des Dickdarmileus: <b>Tumor</b>.</li>
      <li><b>Diagnose:</b> Klinik, Labor mit Laktat, <b>CT mit Kontrastmittel</b>: Ort, Ursache und Zeichen der Strangulation.</li>
      <li><b>Adhäsionsileus ohne Strangulation oder Peritonitis:</b> zunächst konservativ mit Magensonde, Flüssigkeit, Elektrolytausgleich; wasserlösliches Kontrastmittel hilft bei der Entscheidung.</li>
      <li><b>Sofort operieren</b> bei Strangulation, Ischämie, Peritonitis oder inkarzerierter Hernie.</li>
    </ul>`,
    definition:`<p>Ileus ist eine Unterbrechung der Darmpassage. Beim <b>mechanischen Ileus</b> verlegt ein Hindernis den Darm, beim <b>paralytischen</b> fehlt die Peristaltik. Ein Subileus ist eine unvollständige Passagestörung.</p>`,
    anatomie:`<ul>
      <li><b>Dünndarmileus</b> (hoch): früh Erbrechen, wenig Distension.</li>
      <li><b>Dickdarmileus</b> (tief): spät Erbrechen, starke Distension. Bei schlussfähiger Bauhin-Klappe wird das Kolon zu einer geschlossenen Schlinge; das Zäkum ist dann perforationsgefährdet.</li>
    </ul>`,
    entstehung:`<ol>
      <li>Vor dem Hindernis sammeln sich Gas und Flüssigkeit, der Darm <b>dehnt sich</b>.</li>
      <li>Die Peristaltik kämpft dagegen an: <b>kolikartige Schmerzen</b>, „klingende“ Darmgeräusche.</li>
      <li>Der Druck in der Wand steigt, zuerst wird der <b>venöse Abfluss</b> gestört. Die Wand schwillt, Flüssigkeit tritt in Darmlumen und Bauchhöhle über: <b>Volumenmangel</b>, Elektrolytverschiebung.</li>
      <li>Bakterien vermehren sich im gestauten Inhalt und wandern durch die geschädigte Wand.</li>
      <li>Ist auch die <b>arterielle Durchblutung</b> abgeschnürt (Strangulation, Volvulus, Inkarzeration), stirbt die Wand ab: Nekrose, Perforation, Peritonitis, Sepsis.</li>
      <li>Am Ende erlahmt der Darm: Die Geräusche werden still (Totenstille).</li>
    </ol>`,
    klinik:`<ul>
      <li>Kolikartige Bauchschmerzen, Erbrechen (bei tiefem Ileus spät, eventuell kotig = Miserere), Stuhl- und Windverhalt, aufgetriebener Bauch.</li>
      <li>Auskultation: anfangs hochgestellte, klingende Geräusche; später Stille.</li>
      <li><b>Warnzeichen für Strangulation:</b> Dauerschmerz statt Koliken, Peritonismus, Fieber, Tachykardie, steigendes Laktat.</li>
      <li>Immer nach <b>Voroperationen</b> fragen und <b>Bruchpforten</b> untersuchen.</li>
    </ul>`,
    diagnostik:`<ol>
      <li>Untersuchung mit Bruchpforten, rektale Untersuchung.</li>
      <li>Labor: Blutbild, CRP, Elektrolyte, Niere, Laktat, Blutgasanalyse.</li>
      <li><b>CT mit Kontrastmittel:</b> Ort des Übergangs von weitem zu engem Darm, Ursache, Zeichen der Strangulation (verdickte, schlecht kontrastierte Wand, freie Flüssigkeit, Mesenterialödem, geschlossene Schlinge).</li>
      <li>Sonografie als schnelle erste Untersuchung am Bett möglich.</li>
      <li><b>Wasserlösliches Kontrastmittel</b> (z. B. über die Magensonde) beim Adhäsionsileus: Erreicht es das Kolon in der festgelegten Zeit, wird eine konservative Lösung wahrscheinlich.</li>
    </ol>`,
    klassifikation:`<p>Einteilung nach <b>Mechanismus</b> (mechanisch: Obstruktion oder Strangulation; paralytisch; selten vaskulär) und <b>Höhe</b> (Dünndarm, Dickdarm).</p>`+
      H.tbl(["Form","Typische Ursachen"],[
        ["Obstruktion Dünndarm","Verwachsungen, Hernie, Tumor, Morbus Crohn, Gallensteinileus, Bolus"],
        ["Obstruktion Dickdarm","Kolorektales Karzinom, Divertikelstenose"],
        ["Strangulation","Volvulus, inkarzerierte Hernie, Bride mit geschlossener Schlinge, Invagination"],
        ["Paralytisch","Nach Operationen, Peritonitis, Pankreatitis, Elektrolytstörung (Kalium), Medikamente (Opioide)"],
        ["Pseudoobstruktion Kolon","Ogilvie-Syndrom: massive Kolondistension ohne Hindernis"]
      ],true),
    therapie:`<p><b>Konservativ (Adhäsionsileus ohne Zeichen der Strangulation oder Peritonitis):</b></p>
      <ul>
        <li>Magensonde zur Entlastung, Nahrungskarenz, Flüssigkeit und Elektrolyte, Schmerztherapie.</li>
        <li>Wasserlösliches Kontrastmittel mit Röntgenkontrolle: diagnostisch und möglicherweise auch therapeutisch.</li>
        <li>Engmaschig untersuchen. Bessert sich der Zustand nicht innerhalb von etwa 72 Stunden, wird operiert.</li>
      </ul>
      <p><b>Operativ:</b></p>
      <ul>
        <li><b>Sofort</b> bei Strangulation, Ischämie, Peritonitis, Perforation, inkarzerierter Hernie.</li>
        <li>Adhäsiolyse, Bridendurchtrennung; nicht lebensfähigen Darm resezieren.</li>
        <li>Laparoskopie in ausgewählten Fällen mit wenigen Verwachsungen möglich.</li>
        <li><b>Dickdarmileus durch Tumor:</b> Resektion, Stoma oder Stent als Überbrückung je nach Lage und Zustand.</li>
      </ul>
      <p><b>Paralytischer Ileus:</b> Ursache behandeln (Elektrolyte, Opioide reduzieren, Infektion), Magensonde, Mobilisation.</p>`+
      H.unsicher("Die Zeitgrenzen für die konservative Therapie und für die Kontrastmittelpassage stammen aus der internationalen WSES-Leitlinie; die Kliniken handhaben sie teils unterschiedlich. Eine deutsche Leitlinie gibt es nicht."),
    komplikationen:`<p>Darmnekrose, Perforation, Peritonitis, Sepsis, Aspiration beim Erbrechen, Elektrolytentgleisung, akutes Nierenversagen, abdominelles Kompartmentsyndrom.</p>`,
    nachsorge:`<ul>
      <li>Nach Adhäsionsileus kommt ein erneuter Ileus häufig vor.</li>
      <li>Bei Dickdarmileus durch Tumor: onkologische Abklärung und Tumorkonferenz.</li>
    </ul>`,
    stimmt:
      H.stimmt("Über einem Ileus geht die Sonne nicht auf","nur teilweise","Für Strangulation, Ischämie und Peritonitis stimmt das: sofort operieren. Ein Adhäsionsileus ohne diese Zeichen wird aber zunächst konservativ behandelt.")+
      H.stimmt("Sind die Darmgeräusche normal, liegt kein Ileus vor","stimmt nicht","Die Auskultation ist unzuverlässig. Entscheidend sind Klinik, Verlauf und CT.")+
      H.stimmt("Ein normales Laktat schließt eine Strangulation aus","stimmt nicht","Laktat steigt oft erst spät. Klinik und CT-Zeichen sind wichtiger."),
    pruefung:`<ul>
      <li>Unterscheiden Sie mechanischen und paralytischen Ileus nach Klinik und Ursache.</li>
      <li>Was spricht im CT für eine Strangulation?</li>
      <li>Warum ist das Zäkum beim Dickdarmileus besonders perforationsgefährdet? (Größter Durchmesser, nach dem Gesetz von Laplace höchste Wandspannung.)</li>
      <li>Was ist ein Gallensteinileus? (Ein Stein gelangt über eine Fistel in den Darm und bleibt meist im terminalen Ileum stecken.)</li>
    </ul>`,
    leitlinie:H.unsicher("Grundlage ist die internationale WSES-Leitlinie zum Adhäsionsileus. Ihre Empfehlungen werden hier ohne Graduierung zusammengefasst.")+
      H.rec("GP","CT mit Kontrastmittel, um Ursache, Ort und Zeichen der Strangulation zu klären.","WSES 2017")+
      H.rec("GP","Ohne Strangulation, Ischämie oder Peritonitis zunächst konservativ behandeln.","WSES 2017")+
      H.rec("GP","Wasserlösliches Kontrastmittel zur Vorhersage, ob konservativ eine Lösung gelingt.","WSES 2017")+
      H.rec("GP","Bei fehlender Besserung nach etwa 72 Stunden konservativer Therapie operieren.","WSES 2017")
  },
  sources:[src("wsesIleus")],
  links:[["notfall","akutes-abdomen"],["notfall","inkarzeration"],["notfall","mesenterialischaemie"],["k","crc"],["k","divertikulitis"]],
  cards:[
    {q:"Häufigste Ursache des Dünndarmileus? Des Dickdarmileus?",a:"Dünndarm: Verwachsungen. Dickdarm: kolorektales Karzinom."},
    {q:"Zeichen der Strangulation?",a:"Dauerschmerz, Peritonismus, Fieber, Tachykardie, steigendes Laktat; im CT schlecht kontrastierte verdickte Wand, Mesenterialödem, freie Flüssigkeit."},
    {q:"Adhäsionsileus ohne Strangulation – erste Therapie?",a:"Konservativ: Magensonde, Flüssigkeit, Elektrolyte, wasserlösliches Kontrastmittel, engmaschige Kontrolle."},
    {q:"Warum perforiert beim Dickdarmileus meist das Zäkum?",a:"Größter Durchmesser, damit höchste Wandspannung (Gesetz von Laplace)."}
  ],
  quiz:[{q:"Patient mit Adhäsionsileus: Dauerschmerz, Peritonismus, Laktat steigend. Vorgehen?",o:["Weiter konservativ 72 Stunden","Kontrastmittelpassage abwarten","Sofortige Operation","Koloskopie"],c:2,e:"Das sind Zeichen der Strangulation – sofort operieren."}]
});
