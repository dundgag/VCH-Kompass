// Notfälle-Block: Perforation, obere/untere GI-Blutung, Anastomoseninsuffizienz, Platzbauch, Inkarzeration, Mesenterialischämie, ACS, Forrest
fill("notfall","perforation",{
  syn:["freie Luft","Ulkusperforation","Hohlorganperforation"],
  s:{
    kurz:`<ul>
      <li><b>Leitbild:</b> plötzlicher Vernichtungsschmerz, brettharter Bauch; oft Ulkus in der Anamnese, NSAR, Steroide.</li>
      <li><b>CT</b> ist die Untersuchung der Wahl; Röntgen im Stehen/Linksseitenlage nur, wenn keine CT verfügbar.</li>
      <li>Breit wirksame <b>Antibiotika</b> früh, Kulturen; Volumen, Magensonde, PPI.</li>
      <li><b>Operieren</b> bei deutlichem Pneumoperitoneum, Kontrastmittelaustritt oder Peritonitis – so schnell wie möglich.</li>
      <li>Ulkusperforation unter 2 cm: <b>Übernähung</b>, beim stabilen Patienten laparoskopisch. Magenulkus: an Karzinom denken.</li>
    </ul>`,
    definition:`<p>Durchbruch eines Hohlorgans in die freie Bauchhöhle. Häufige Ursachen: gastroduodenales Ulkus, Divertikulitis, Tumor, Ischämie, Fremdkörper, iatrogen (Endoskopie), Trauma.</p>`,
    entstehung:`<ol><li>Ein Ulkus (Säure, H. pylori, NSAR) frisst sich durch die Wand.</li><li>Säure und Mageninhalt laufen in die Bauchhöhle: zuerst <b>chemische Peritonitis</b> mit stärkstem Schmerz.</li><li>Oft folgt ein scheinbar ruhigeres Intervall, weil die Schmerzrezeptoren „ermüden“.</li><li>Nach einigen Stunden besiedeln Bakterien die Bauchhöhle: <b>bakterielle Peritonitis</b>, Sepsis.</li><li>Bei Dickdarmperforation ist die bakterielle Last sofort hoch (kotige Peritonitis).</li></ol>`,
    klinik:`<ul><li>Plötzlicher stärkster Bauchschmerz, Abwehrspannung, Schonhaltung.</li><li>Ältere, Immunsupprimierte, Patienten unter Steroiden: oft wenig Befund.</li><li>Später Sepsis: Fieber, Tachykardie, Hypotonie.</li></ul>`,
    diagnostik:`<ol><li>Labor einschließlich Blutgasanalyse (Laktat).</li><li><b>CT</b> beim akuten Abdomen; zeigt freie Luft, Lage der Perforation, Flüssigkeit.</li><li>Röntgen Thorax/Abdomen nur, wenn die CT nicht schnell verfügbar ist.</li><li>Kein freier Luftnachweis, aber weiter Verdacht: wasserlösliches Kontrastmittel.</li><li>Risikoeinschätzung z. B. mit Boey-, PULP-Score oder ASA.</li></ol>`,
    therapie:`<ul>
      <li><b>Konservativ</b> nur in ausgewählten Fällen, wenn die Perforation im Kontrastmittel gedeckt ist; nicht routinemäßig.</li>
      <li><b>Operation</b> bei Pneumoperitoneum, Kontrastmittelaustritt oder Peritonitis; so schnell wie möglich, besonders bei Verzögerung oder Alter über 70.</li>
      <li><b>Zugang:</b> laparoskopisch beim stabilen Patienten; offen beim instabilen.</li>
      <li><b>Ulkusperforation unter 2 cm:</b> Übernähung; ein Netzzipfel (Omentum-Patch) nicht routinemäßig.</li>
      <li><b>Große Perforationen</b> (ab 2 cm): je nach Lage; bei Verdacht auf Magenkarzinom Resektion mit Schnellschnitt.</li>
      <li><b>Antibiotika</b> breit und früh; Kulturen (Bakterien, Pilze); kurze Gabe über 3–5 Tage bzw. bis die Entzündungswerte sinken.</li>
      <li>Danach: PPI, H. pylori testen und eradizieren, NSAR absetzen.</li>
      <li><b>Kolonperforation:</b> siehe Divertikulitis (Operation innerhalb von 6 Stunden bei freier Perforation).</li>
    </ul>`,
    stimmt:H.stimmt("Keine freie Luft im Röntgen = keine Perforation","stimmt nicht","Ein Teil der Perforationen zeigt im Röntgen keine freie Luft. Die CT ist deutlich empfindlicher.")+
      H.stimmt("Jede Ulkusperforation bekommt einen Omentum-Patch","stimmt nicht","Kleine Perforationen unter 2 cm werden primär übernäht; ein Patch ist nicht routinemäßig nötig."),
    pruefung:`<ul><li>Warum hat der Patient nach dem Initialschmerz manchmal ein ruhigeres Intervall?</li><li>Wie versorgen Sie eine Ulkusperforation?</li><li>Was tun Sie nach der Operation zur Rezidivvermeidung?</li></ul>`,
    leitlinie:H.unsicher("Eine deutsche Leitlinie zur Ulkusperforation gibt es nicht; Grundlage ist die internationale WSES-Leitlinie (GRADE).")+
      H.rec("S","CT beim akuten Abdomen; Röntgen, wenn keine CT schnell verfügbar ist.","WSES 2020")+
      H.rec("S","Operation bei Pneumoperitoneum, Kontrastmittelaustritt oder Peritonitis; so schnell wie möglich.","WSES 2020")+
      H.rec("S","Offene Operation beim instabilen Patienten; breite Antibiotika früh, Kulturen.","WSES 2020")+
      H.recBundle("Schwache Empfehlungen (gebündelt)",[
        "Laparoskopie beim stabilen Patienten.",
        "Primäre Naht bei Perforation unter 2 cm; Omentum-Patch nicht routinemäßig.",
        "Nicht-operative Therapie nicht routinemäßig.",
        "Antibiotika 3–5 Tage; Antimykotika nur bei Hochrisiko.",
        "Keine endoskopische Verschlusstherapie als Standard.",
        "Risikoscores (Boey, PULP, ASA)."
      ])
  },
  sources:[src("wsesUlkus")],
  links:[["notfall","akutes-abdomen"],["k","ulkus"],["k","divertikulitis"],["k","peritonitis"]],
  cards:[{q:"Ulkusperforation unter 2 cm – Versorgung?",a:"Übernähung (Omentum-Patch nicht routinemäßig); laparoskopisch bei Stabilität."},{q:"Bildgebung der Wahl bei Verdacht auf Perforation?",a:"CT."}],
  quiz:[{q:"68-Jähriger, instabil, freie Luft, diffuse Peritonitis. Zugang?",o:["Laparoskopie","Offene Laparotomie","Konservativ","Endoskopischer Clip"],c:1,e:"Beim instabilen Patienten offene Operation (stark)."}]
});

fill("notfall","ogib",{
  syn:["Hämatemesis","Meläna","Ulkusblutung","Varizenblutung","Teerstuhl"],
  s:{
    kurz:`<ul>
      <li><b>Kreislauf stabilisieren</b>; Transfusion bei Hb unter 7 g/dl (nicht über 10 g/dl ohne Zeichen der Sauerstoffnot).</li>
      <li><b>PPI</b> i. v. vor der Endoskopie; bei schwerer Blutung Erythromycin 30–120 min vorher.</li>
      <li><b>ÖGD</b> mit Risikofaktoren (z. B. Glasgow-Blatchford ≥ 12) innerhalb von 6–24 Stunden; ohne Risiko innerhalb von 24–72 Stunden.</li>
      <li>Endoskopisch behandeln: <b>Forrest Ia, Ib, IIa</b>; IIb Koagel möglichst entfernen.</li>
      <li>Versagt die Endoskopie: <b>Angioembolisation oder Operation</b>.</li>
      <li><b>Varizenblutung:</b> vasoaktive Substanz und Antibiotika vor der Endoskopie, Ligatur, früher TIPS bei hohem Risiko.</li>
    </ul>`,
    definition:`<p>Blutung oberhalb der Flexura duodenojejunalis. Häufigste Ursache ist das gastroduodenale Ulkus; weitere sind Varizen, Erosionen, Mallory-Weiss-Läsion, Tumoren, Angiodysplasien.</p>`,
    anatomie:`<p>Ein Ulkus an der Hinterwand des Bulbus duodeni kann die <b>A. gastroduodenalis</b> arrodieren – Ursache schwerster Blutungen und Ziel der Umstechung bzw. Embolisation.</p>`,
    entstehung:`<ol><li>Ein Ulkus erreicht die Wand eines Gefäßes.</li><li>Die Arterienwand wird angedaut und reißt: spritzende Blutung (Forrest Ia).</li><li>Blut im Darm wirkt abführend und wird zu Teerstuhl verdaut; im Magen wird es durch Säure zu „Kaffeesatz“.</li><li>Blutverlust führt zu Volumenmangel, Tachykardie, Schock; Harnstoff steigt durch Eiweißaufnahme aus dem Blut.</li></ol>`,
    klinik:`<ul><li>Hämatemesis (frisch oder Kaffeesatz), Meläna, bei massiver Blutung auch rotes Blut aus dem After.</li><li>Schockzeichen: Tachykardie, Hypotonie, Blässe, Schwindel.</li></ul>`,
    diagnostik:`<ol><li>Kreislauf, Hb, Gerinnung, Blutgruppe, Harnstoff; Medikamente (Antikoagulanzien, Thrombozytenhemmer, NSAR).</li><li>Risikoeinschätzung mit dem Glasgow-Blatchford-Score (0–1 = niedriges Risiko).</li><li><b>ÖGD</b> nach Zeitfenster; Biopsien verdächtiger Läsionen und auf H. pylori.</li></ol>`,
    klassifikation:`<p>Endoskopische Einteilung nach <b>Forrest</b>, siehe Scores.</p>`,
    therapie:`<p><b>Vor der Endoskopie:</b> Volumen, restriktive Transfusion (Hb unter 7), PPI-Bolus i. v. (80 mg), Erythromycin oder Metoclopramid bei schwerer Blutung. Antikoagulation bis zur Endoskopie pausieren; DOAK bei lebensbedrohlicher Blutung antagonisieren (PPSB, Andexanet alfa, Idarucizumab).</p>
      <p><b>Endoskopisch:</b> Injektion immer kombiniert mit einem zweiten mechanischen oder thermischen Verfahren (Clip, Thermie); Over-the-Scope-Clip bei Versagen oder hohem Rezidivrisiko.</p>
      <p><b>Wenn die Endoskopie versagt</b> oder die Quelle nicht gefunden wird: radiologische (Angioembolisation) oder chirurgische Intervention. Angioembolisation besonders bei stabilen Patienten nach zweimaligem Versagen; operativ Umstechung des Ulkusgrunds (bei Duodenalulkus Umstechung der A. gastroduodenalis).</p>
      <p><b>Danach:</b> PPI; H. pylori eradizieren; ASS nur zur Primärprophylaxe absetzen.</p>
      <p><b>Varizenblutung:</b> Terlipressin, Somatostatin oder Octreotid plus Antibiotika (3–7 Tage) vor der Endoskopie; Ösophagusvarizen ligieren, Fundusvarizen mit Cyanoacrylat; früher TIPS innerhalb von 72 Stunden bei hohem Rezidivrisiko; kein FFP; PPI nach gesicherter Varizenblutung absetzen.</p>`+
      H.unsicher("Dosierungen nach Fachinformation."),
    komplikationen:`<p>Rezidivblutung, Aspiration, hämorrhagischer Schock, Multiorganversagen; bei Varizen hepatische Enzephalopathie.</p>`,
    stimmt:H.stimmt("Großzügig transfundieren, damit der Patient Reserven hat","stimmt nicht","Restriktiv: Transfusion bei Hb unter 7 g/dl; über 10 g/dl ohne Sauerstoffnot nicht (stark).")+
      H.stimmt("Am nächsten Tag routinemäßig nachspiegeln","stimmt nicht","Eine routinemäßige Second-look-Endoskopie wird nicht empfohlen."),
    pruefung:`<ul><li>Forrest-Klassifikation und Konsequenz?</li><li>Welche Arterie blutet beim Hinterwandulkus des Bulbus?</li><li>Was tun nach erfolgloser endoskopischer Blutstillung?</li><li>Therapie der Varizenblutung?</li></ul>`,
    leitlinie:
      H.rec("EK","Transfusion bei Hb unter 7 g/dl; nicht über 10 g/dl ohne Zeichen der Hypoxie (soll, stark).","S2k 2025")+
      H.rec("EK","ÖGD innerhalb von 6–24 Stunden bei Risikofaktoren (z. B. GBS ≥ 12) (soll, stark); ohne Risiko 24–72 Stunden (sollte).","Empfehlung 3.7")+
      H.rec("EK","PPI i. v. als 80-mg-Bolus vor der Endoskopie (soll, stark).","")+
      H.rec("EK","Endoskopisch behandeln: Forrest Ia, Ib, IIa (soll, stark); Injektion mit zweitem Verfahren kombinieren.","")+
      H.rec("EK","Radiologische oder chirurgische Intervention bei technischem Versagen oder unklarer Quelle (soll, stark).","")+
      H.rec("EK","Varizenblutung: vasoaktive Substanz und Antibiotika vor der Endoskopie (soll, stark); früher TIPS bei hohem Risiko (soll, stark).","")+
      H.unsicher("S2k-Leitlinie: Empfehlungsstärke als stark (soll), schwach (sollte) oder offen (kann), ohne A/B/0. Hier als Expertenkonsens markiert, die Stärke steht in Klammern.")
  },
  sources:[src("gib"), src("wsesUlkus")],
  links:[["score","forrest"],["k","ulkus"],["notfall","ugib"],["score","childpugh"]],
  cards:[
    {q:"Transfusionsgrenze bei oberer GI-Blutung?",a:"Hb unter 7 g/dl; über 10 g/dl ohne Hypoxiezeichen nicht."},
    {q:"Zeitpunkt der ÖGD bei Risikofaktoren (GBS ≥ 12)?",a:"Innerhalb von 6–24 Stunden nach Aufnahme."},
    {q:"Welche Forrest-Stadien werden endoskopisch behandelt?",a:"Ia, Ib, IIa; IIb Koagel möglichst entfernen."},
    {q:"Varizenblutung: was vor der Endoskopie?",a:"Vasoaktive Substanz (Terlipressin/Somatostatin/Octreotid) und Antibiotika."}
  ],
  quiz:[{q:"Duodenalulkus Forrest Ia, endoskopische Blutstillung zweimal erfolglos, Patient stabil. Nächster Schritt?",o:["Dritte Endoskopie","Angioembolisation","Abwarten mit PPI","TIPS"],c:1,e:"Nach Versagen der Endoskopie radiologische oder chirurgische Intervention; beim stabilen Patienten bietet sich die Angioembolisation an."}]
});

fill("notfall","ugib",{
  syn:["Hämatochezie","Divertikelblutung","Angiodysplasie"],
  s:{
    kurz:`<ul>
      <li>Rotes Blut aus dem After: zuerst an eine <b>obere</b> Blutung denken, wenn der Patient instabil ist.</li>
      <li><b>Instabil</b> mit starker Hämatochezie: obere Blutung ausschließen, dann <b>CT-Angiografie</b> und/oder Koloskopie innerhalb von 24 Stunden.</li>
      <li><b>Stabil:</b> Koloskopie nach Vorbereitung innerhalb von 24–72 Stunden.</li>
      <li>Häufige Ursachen: Divertikel, Angiodysplasien, Kolitis, Tumoren, Hämorrhoiden.</li>
      <li>Operation nur, wenn Endoskopie und Embolisation scheitern – möglichst nach Lokalisation der Quelle.</li>
    </ul>`,
    definition:`<p>Blutung distal der Flexura duodenojejunalis, meist aus dem Kolon. Die meisten hören von selbst auf.</p>`,
    diagnostik:`<ol><li>Anamnese, rektale Untersuchung, Proktoskopie.</li><li>Instabil: ÖGD zum Ausschluss einer oberen Quelle, dann CT-Angiografie (zeigt aktive Blutung ab etwa 0,3–0,5 ml/min).</li><li>Koloskopie nach Vorbereitung.</li></ol>`+H.unsicher("Die Nachweisgrenze der CT-Angiografie ist ein Literaturrichtwert, keine Leitlinienzahl."),
    therapie:`<ul><li>Endoskopische Blutstillung (Clips, Injektion, Thermie).</li><li>Angioembolisation bei aktiver Blutung in der CT-Angiografie.</li><li>Operation als letzte Möglichkeit; ohne Lokalisation der Quelle droht eine (sub)totale Kolektomie.</li></ul>`,
    pruefung:`<ul><li>Warum bei massiver Hämatochezie eine ÖGD?</li><li>Rolle der CT-Angiografie?</li></ul>`,
    leitlinie:H.rec("EK","Instabil mit starker Hämatochezie: nach Ausschluss einer oberen Blutung CT-Angiografie und/oder Koloskopie innerhalb von 24 Stunden (sollte).","S2k 2025")+
      H.rec("EK","Stabile Patienten: Koloskopie nach Vorbereitung innerhalb von 24–72 Stunden (soll, stark).","S2k 2025")
  },
  sources:[src("gib")],
  links:[["notfall","ogib"],["k","divertikulitis"],["k","crc"]],
  cards:[{q:"Untere GI-Blutung, stabil – Zeitpunkt der Koloskopie?",a:"Nach Vorbereitung innerhalb von 24–72 Stunden."}]
});

fill("notfall","insuffizienz",{
  syn:["Anastomosenleck","Nahtinsuffizienz"],
  s:{
    kurz:`<ul>
      <li>Daran denken bei <b>Verschlechterung ab dem 3.–7. Tag</b>: Fieber, Tachykardie, Schmerz, steigendes CRP, Darmatonie, trübe Drainage, neue Arrhythmie.</li>
      <li><b>CT mit Kontrastmittel</b> (auch rektal bzw. oral), beim Rektum Endoskopie.</li>
      <li><b>Instabil oder Peritonitis:</b> Relaparotomie/-laparoskopie – Anastomose übernähen, neu anlegen oder ausleiten (Stoma).</li>
      <li><b>Stabil und umschrieben:</b> Antibiotika, Drainage, beim Rektum endoskopische Vakuumtherapie.</li>
    </ul>`,
    definition:`<p>Undichtigkeit einer Anastomose mit Austritt von Darminhalt. Am häufigsten nach tiefer Rektumresektion und Ösophagusresektion.</p>`,
    entstehung:`<ol><li>Eine Anastomose heilt nur, wenn sie <b>gut durchblutet</b> und <b>spannungsfrei</b> ist.</li><li>Schlechte Durchblutung (zu weit abgesetzte Gefäße, Schock, Vasopressoren), Spannung, technische Fehler, Infektion, Mangelernährung, Steroide, Rauchen und Bestrahlung stören die Heilung.</li><li>Die Naht hält zunächst mechanisch; zwischen Tag 3 und 7 ist die Wunde am schwächsten (Kollagenabbau überwiegt) – deshalb zeigt sich die Insuffizienz typischerweise dann.</li></ol>`,
    klinik:`<ul><li>Fieber, Tachykardie, Bauchschmerz, Peritonismus, Darmatonie, Verwirrtheit, neue Herzrhythmusstörung.</li><li>Trübes, kotiges oder galliges Sekret in der Drainage.</li><li>Ein Ileostoma schützt nicht vor der Insuffizienz, mildert aber die Folgen.</li></ul>`,
    diagnostik:`<ol><li>Labor (CRP-Verlauf, Leukozyten, Laktat).</li><li>CT mit intravenösem und luminalem Kontrastmittel.</li><li>Bei tiefer Rektumanastomose: Endoskopie (zugleich Therapie möglich).</li></ol>`,
    therapie:`<ul><li><b>Stabil, umschrieben:</b> Antibiotika, CT-gesteuerte Drainage; tiefe Rektumanastomose: endoskopische Vakuumtherapie; ggf. Stoma vorschalten.</li><li><b>Instabil, diffuse Peritonitis:</b> Operation; je nach Befund Übernähung, Neuanlage mit Stoma oder Auflösung der Anastomose (z. B. Hartmann, endständiges Ileostoma).</li><li>Ösophagus: endoskopische Vakuumtherapie oder Stent; bei Magenschlauchnekrose Operation.</li></ul>`+
      H.unsicher("Eine eigene deutsche Leitlinie zur Anastomoseninsuffizienz gibt es nicht. Das Vorgehen folgt allgemeinem chirurgischem Standard und den Kapiteln der Einzelleitlinien."),
    stimmt:H.stimmt("Niedriges CRP am 3. Tag schließt eine Insuffizienz aus","nicht sicher","Ein niedriges CRP macht eine Insuffizienz unwahrscheinlicher, schließt sie aber nicht aus. Klinik und Verlauf entscheiden."),
    pruefung:`<ul><li>Risikofaktoren der Anastomoseninsuffizienz?</li><li>Warum zeigt sie sich typischerweise am 3.–7. Tag?</li><li>Wie behandeln Sie eine Insuffizienz nach tiefer anteriorer Rektumresektion?</li></ul>`
  },
  sources:[src("krk")],
  links:[["op","tme"],["op","oesophagektomie"],["score","clavien"],["k","peritonitis"]],
  cards:[{q:"Typischer Zeitpunkt einer Anastomoseninsuffizienz?",a:"Etwa Tag 3–7 nach der Operation."},{q:"Therapie bei umschriebener Insuffizienz nach tiefer Rektumresektion?",a:"Endoskopische Vakuumtherapie, Antibiotika, ggf. Drainage und Stoma."}]
});

fill("notfall","platzbauch",{
  syn:["Fasziendehiszenz","Wunddehiszenz"],
  s:{
    kurz:`<ul>
      <li><b>Warnzeichen:</b> lachsfarbene, seröse Sekretion aus der Wunde um den 5.–10. Tag.</li>
      <li><b>Kompletter Platzbauch</b> (Darm liegt frei): steril feucht abdecken, Notfall-OP zum Faszienverschluss.</li>
      <li><b>Vorbeugen:</b> Faszie mit kleinen Stichen und kleinem Abstand verschließen (Small-Bites-Technik), Faden-zu-Wunde-Verhältnis mindestens 4:1.</li>
    </ul>`,
    definition:`<p>Auseinanderweichen der Faszie nach Laparotomie. Inkomplett (Haut intakt, Darm unter der Haut) oder komplett (Eingeweide liegen frei).</p>`,
    entstehung:`<ol><li>Erhöhter Druck im Bauch (Husten, Ileus, Aszites) zieht an der Naht.</li><li>Die Fäden schneiden durch schwaches Gewebe (Infektion, Mangelernährung, Steroide, Adipositas, Rauchen, Notfalloperation).</li><li>Große, wenige Stiche fassen viel Gewebe, das abstirbt – die Naht lockert sich.</li><li>Die Faszie weicht auseinander; die Hautnaht hält zunächst noch.</li></ol>`,
    therapie:`<ul><li>Kompletter Platzbauch: steril feucht abdecken, Schmerztherapie, OP: Débridement, erneuter Faszienverschluss, ggf. Netz oder vorübergehend offenes Abdomen mit Unterdrucktherapie.</li><li>Inkompletter Platzbauch bei stabilem Patienten: individuell, teils konservativ mit späterer Narbenhernien-Versorgung.</li></ul>`+H.unsicher("Für den Platzbauch selbst gibt es keine eigene deutsche Leitlinie; die Prävention folgt der EHS-Leitlinie zum Bauchdeckenverschluss."),
    stimmt:H.stimmt("Große Stiche halten besser","stimmt nicht","Kleine Stiche (etwa 5 mm vom Rand, 5 mm Abstand) mit langsam resorbierbarem Faden senken Narbenhernien und Platzbäuche."),
    pruefung:`<ul><li>Risikofaktoren für einen Platzbauch?</li><li>Was ist die Small-Bites-Technik?</li></ul>`,
    leitlinie:H.rec("S","Mittellinie mit fortlaufender Small-Bites-Technik und langsam resorbierbarem Faden verschließen; Faden-zu-Wunde-Verhältnis mindestens 4:1.","EHS 2015")
  },
  sources:[src("ehsClosure")],
  links:[["k","narbenhernie"],["notfall","acs"]],
  cards:[{q:"Warnzeichen eines drohenden Platzbauchs?",a:"Lachsfarbene, seröse Wundsekretion um den 5.–10. postoperativen Tag."},{q:"Faden-zu-Wunde-Verhältnis beim Faszienverschluss?",a:"Mindestens 4:1 (Small Bites)."}]
});

fill("notfall","inkarzeration",{
  syn:["eingeklemmter Bruch","Inkarzeration"],
  s:{
    kurz:`<ul>
      <li>Harte, schmerzhafte, <b>nicht reponierbare</b> Hernie, oft mit Ileus.</li>
      <li><b>Zeichen der Strangulation</b> (Rötung, Peritonismus, Fieber, Laktat, Sepsis): sofort operieren, keine Reposition versuchen.</li>
      <li>Ohne Strangulationszeichen und kurz bestehend: <b>vorsichtige Reposition</b> (Taxis) unter Analgesie möglich, danach Beobachtung und zeitnahe OP.</li>
      <li>Bei der OP Darm auf Durchblutung prüfen; Netz auch im Notfall möglich, wenn kein grob verschmutztes Feld.</li>
    </ul>`,
    definition:`<p>Einklemmung des Bruchinhalts in der Bruchpforte. Bei Femoralhernien besonders häufig. Sonderform: Richter-Hernie (nur ein Teil der Darmwand eingeklemmt).</p>`,
    entstehung:`<ol><li>Inhalt tritt durch eine enge Pforte und schwillt an.</li><li>Zuerst wird der venöse Abfluss abgedrückt: Ödem, weitere Schwellung.</li><li>Dann wird die arterielle Zufuhr unterbrochen: <b>Strangulation</b>, Nekrose, Perforation.</li></ol>`,
    diagnostik:`<p>Klinisch; Bildgebung (Sonografie, CT) nur, wenn unklar oder um Ileus und Ischämie zu beurteilen. Die OP nicht verzögern.</p>`,
    therapie:`<ul><li>Strangulationszeichen: sofortige Operation.</li><li>Sonst: Taxis unter Analgesie/Sedierung möglich; nach erfolgreicher Reposition Beobachtung (Gefahr der „Reposition en bloc“ – eingeklemmter Darm samt Schnürring zurückgedrückt).</li><li>OP: Bruchsack eröffnen, Darm beurteilen; nicht vitaler Darm wird reseziert; Laparoskopie zur Beurteilung des Darms hilfreich.</li><li>Netzreparation im sauberen oder sauber-kontaminierten Feld auch im Notfall möglich.</li></ul>`+
      H.unsicher("Die Details (Zeitgrenzen für die Taxis, Netz im kontaminierten Feld) folgen internationalen Leitlinien (WSES 2017, EHS 2026) und sind dort teils schwach belegt."),
    stimmt:H.stimmt("Eine eingeklemmte Hernie immer zuerst zurückdrücken","stimmt nicht","Bei Zeichen der Strangulation keine Reposition, sondern sofort operieren. Sonst droht, nekrotischen Darm in den Bauch zurückzuschieben."),
    pruefung:`<ul><li>Was ist eine Reposition en bloc?</li><li>Was ist eine Richter-Hernie, und warum ist sie gefährlich?</li></ul>`
  },
  sources:[src("wsesHernie"), src("ehsNotfall"), src("herniasurge")],
  links:[["k","leistenhernie"],["k","narbenhernie"],["notfall","ileus"]],
  cards:[{q:"Inkarzerierte Hernie mit Rötung und Peritonismus – Reposition?",a:"Nein, sofort operieren."},{q:"Reposition en bloc?",a:"Eingeklemmter Darm wird samt Schnürring zurückgedrückt – Einklemmung besteht weiter."}]
});

fill("notfall","mesenterialischaemie",{
  syn:["Mesenterialinfarkt","NOMI","Mesenterialvenenthrombose","AMI"],
  s:{
    kurz:`<ul>
      <li><b>Schmerz stärker als der Befund</b>, oft bei Vorhofflimmern, Arteriosklerose oder im Schock.</li>
      <li>Sofort <b>CT-Angiografie</b> (arterielle und venöse Phase), unabhängig von der Nierenfunktion; Verdacht auf der Anforderung nennen.</li>
      <li><b>Laktat oder D-Dimer allein</b> beweisen oder widerlegen nichts.</li>
      <li>Heparin, Antibiotika; <b>Revaskularisation vor Darmresektion</b>, endovaskulär als erste Wahl.</li>
      <li>Resektion ohne primäre Anastomose und <b>Second Look</b>. Behandlung in Zentren mit Gefäß- und Viszeralchirurgie rund um die Uhr.</li>
    </ul>`,
    definition:`<ul><li><b>Arteriell okklusiv:</b> Embolie (meist kardial) oder Thrombose (auf arteriosklerotischer Stenose) der A. mesenterica superior.</li><li><b>NOMI:</b> nicht okklusive Ischämie durch Minderdurchblutung im Schock, unter Vasopressoren, nach Herzoperation.</li><li><b>Mesenterialvenenthrombose:</b> Abflussstörung, oft bei Gerinnungsstörung.</li></ul>`,
    entstehung:`<ol><li>Die Darmschleimhaut braucht viel Sauerstoff und stirbt als Erstes ab.</li><li>Schleimhautischämie: starker viszeraler Schmerz, aber der Bauch ist noch weich (deshalb Schmerz stärker als Befund).</li><li>Nach einigen Stunden ist die ganze Wand betroffen: Darmatonie, Bakterien wandern durch die Wand.</li><li>Transmurale Nekrose: Peritonitis, Sepsis, Laktat steigt spät.</li></ol>`,
    klinik:`<p>Plötzlicher starker Schmerz bei geringem Befund; Erbrechen, Durchfall (blutig); später Peritonitis, Schock. Bei Embolie oft Vorhofflimmern.</p>`,
    diagnostik:`<ol><li><b>CT-Angiografie</b> in arterieller und venöser Phase, 1-mm-Schichten, sofort – auch bei eingeschränkter Nierenfunktion.</li><li>Laktat und D-Dimer nicht allein zur Bestätigung oder zum Ausschluss.</li></ol>`,
    therapie:`<ul>
      <li>Heparin, Antibiotika, Volumen.</li>
      <li><b>Revaskularisation vor Resektion</b>; endovaskulär als erste Wahl bei Embolie oder Thrombose der AMS; offen bzw. retrograd offenes Stenting, wenn perkutan nicht möglich.</li>
      <li>Darm beurteilen (ggf. ICG-Fluoreszenz); nicht vitalen Darm resezieren, <b>ohne primäre Anastomose</b>, <b>Second-Look</b>-Operation.</li>
      <li><b>NOMI:</b> Kreislauf optimieren; intraarterielle Vasodilatatoren (z. B. Papaverin, Prostaglandin) in die AMS möglich; bei abdominellem Kompartmentsyndrom Dekompression.</li>
      <li><b>Venenthrombose:</b> Heparin als erste Wahl; Ursache suchen; Antikoagulation 3–6 Monate (bei bleibender Ursache unbefristet); Intervention bei Verschlechterung.</li>
    </ul>`,
    stimmt:H.stimmt("Normales Laktat schließt eine Mesenterialischämie aus","stimmt nicht","Laktat steigt oft erst bei Nekrose. Einzelne Biomarker sollen nicht zum Ausschluss verwendet werden."),
    pruefung:`<ul><li>Drei Formen der Mesenterialischämie?</li><li>Warum Schmerz stärker als Befund?</li><li>Warum Revaskularisation vor Resektion und Second Look?</li></ul>`,
    leitlinie:H.unsicher("Grundlage ist die internationale ESVS-Leitlinie 2025 (Klasse I–III, Evidenzlevel A–C). Klasse I entspricht etwa einer starken, IIa einer mittleren, IIb einer schwachen Empfehlung.")+
      H.rec("S","Sofortige CT-Angiografie in arterieller und venöser Phase, unabhängig von der Nierenfunktion.","ESVS Klasse I")+
      H.rec("S","Behandlung in Zentren mit 24/7-Versorgung und offener sowie endovaskulärer Erfahrung.","ESVS Klasse I")+
      H.rec("S","Antibiotika bei akuter Mesenterialischämie.","ESVS Klasse I")+
      H.rec("W","Endovaskuläre Revaskularisation als erste Wahl; Revaskularisation vor Resektion; Resektion ohne primäre Anastomose mit Second Look.","ESVS Klasse IIa")+
      H.rec("S","Venenthrombose: Heparin als erste Wahl; 3–6 Monate Antikoagulation.","ESVS Klasse I")+
      H.recBundle("Weitere (gebündelt)",["Einzelne Biomarker nicht zur Bestätigung/zum Ausschluss (Klasse III).","NOMI: intraarterielle Vasodilatatoren möglich (IIb); Dekompression bei Kompartmentsyndrom (I).","ICG-Fluoreszenz zur Darmbeurteilung möglich (IIb)."])
  },
  sources:[src("esvs")],
  links:[["notfall","akutes-abdomen"],["notfall","acs"]],
  cards:[{q:"Akute Mesenterialischämie: Diagnostik der Wahl?",a:"Sofortige CT-Angiografie (arteriell + venös), unabhängig von der Nierenfunktion."},{q:"Reihenfolge bei AMI: Resektion oder Revaskularisation zuerst?",a:"Revaskularisation vor Resektion; Resektion ohne Anastomose, Second Look."}],
  quiz:[{q:"Welche Aussage zur Mesenterialischämie stimmt?",o:["Normales Laktat schließt sie aus","D-Dimer beweist sie","Einzelne Biomarker sollen nicht zum Ausschluss dienen","CT erst bei normaler Nierenfunktion"],c:2,e:"Laut ESVS 2025 sollen einzelne Biomarker nicht zur Bestätigung oder zum Ausschluss genutzt werden."}]
});

fill("notfall","acs",{
  syn:["Kompartmentsyndrom","intraabdominelle Hypertension","IAH","Blasendruck"],
  s:{
    kurz:`<ul>
      <li><b>Messen:</b> Blasendruck (intravesikal) in Rückenlage, am Ende der Ausatmung, Nullpunkt mittlere Axillarlinie.</li>
      <li><b>IAH</b> ab 12 mmHg anhaltend; <b>ACS</b> bei über 20 mmHg mit neuem Organversagen.</li>
      <li>Zuerst konservativ: Sedierung/Analgesie, Magen- und Darmentlastung, Flüssigkeitsbilanz, Drainage von Aszites.</li>
      <li>Manifestes ACS trotz Therapie: <b>Dekompressionslaparotomie</b> mit offenem Abdomen.</li>
    </ul>`,
    definition:`<p>Der Druck im Bauchraum (normal etwa 5–7 mmHg) steigt so stark, dass Organe nicht mehr durchblutet werden.</p>`+
      H.tbl(["Grad IAH","Druck (mmHg)"],[["I","12–15"],["II","16–20"],["III","21–25"],["IV","über 25"]]),
    entstehung:`<ol><li>Massive Volumengabe, Darmödem, Ileus, Blutung, Aszites, enger Bauchdeckenverschluss erhöhen den Druck.</li><li>Der Druck drückt auf Venen (V. cava): weniger Rückstrom, weniger Herzzeitvolumen.</li><li>Das Zwerchfell wird hochgedrückt: hohe Beatmungsdrücke.</li><li>Nierenvenen und -gewebe werden komprimiert: Oligurie.</li><li>Darmdurchblutung sinkt: mehr Ödem – ein Teufelskreis.</li></ol>`,
    klinik:`<p>Gespannter Bauch, steigende Beatmungsdrücke, Oligurie, Hypotonie trotz Volumen, steigendes Laktat.</p>`,
    therapie:`<ul><li>Konservativ: Sedierung, Analgesie, ggf. Relaxierung; Magensonde, Darmrohr, Prokinetika; ausgeglichene Bilanz; Punktion von Aszites.</li><li>Dekompressionslaparotomie bei manifestem ACS; danach offenes Abdomen mit Unterdrucktherapie und möglichst früher Faszienverschluss.</li></ul>`,
    stimmt:H.stimmt("Ein weicher Bauch beim Tasten schließt ein ACS aus","stimmt nicht","Die klinische Untersuchung ist unzuverlässig; der Blasendruck muss gemessen werden."),
    pruefung:`<ul><li>Definition IAH und ACS?</li><li>Wie wird der Blasendruck gemessen?</li><li>Warum Oligurie beim ACS?</li></ul>`,
    leitlinie:H.unsicher("Grundlage ist die internationale WSACS-Leitlinie von 2013; eine deutsche Leitlinie gibt es nicht.")+
      H.rec("S","Intravesikale Druckmessung als Standard.","WSACS 2013")+
      H.rec("S","Dekompressionslaparotomie bei manifestem ACS.","WSACS 2013")
  },
  sources:[src("wsacs")],
  links:[["notfall","mesenterialischaemie"],["notfall","platzbauch"],["k","pankreatitis-akut"]],
  cards:[{q:"Definition abdominelles Kompartmentsyndrom?",a:"Anhaltender intraabdomineller Druck über 20 mmHg mit neuem Organversagen."},{q:"IAH Grad II?",a:"16–20 mmHg."}]
});

fill("score","forrest",{
  title:"Forrest-Klassifikation",
  s:{
    kurz:`<p>Endoskopische Einteilung der <b>Ulkusblutung</b> nach Blutungsaktivität und Blutungszeichen. Sie bestimmt, ob endoskopisch behandelt wird, und schätzt das Rezidivrisiko.</p>`,
    tabelle:H.tbl(["Stadium","Befund","Endoskopische Therapie (S2k 2025)"],[
      ["Ia","Aktive, spritzende arterielle Blutung","Ja (soll)"],
      ["Ib","Aktive Sickerblutung","Ja (soll)"],
      ["IIa","Sichtbarer Gefäßstumpf","Ja (soll)"],
      ["IIb","Haftendes Koagel","Koagel möglichst entfernen, dann nach Befund (sollte)"],
      ["IIc","Hämatinbelag","Nein"],
      ["III","Fibrinbelegtes Ulkus ohne Blutungszeichen","Nein"]
    ],true)
  },
  calc:{items:[{id:"f",label:"Befund",type:"select",opts:[["Spritzende Blutung","Ia"],["Sickerblutung","Ib"],["Sichtbarer Gefäßstumpf","IIa"],["Haftendes Koagel","IIb"],["Hämatin","IIc"],["Keine Blutungszeichen","III"]]}],
    compute:v=>v.f, show:r=>"Forrest "+r,
    interpret:r=>({Ia:"Endoskopische Blutstillung (kombiniert).",Ib:"Endoskopische Blutstillung (kombiniert).",IIa:"Endoskopische Therapie des Gefäßstumpfs.",IIb:"Koagel möglichst entfernen, darunterliegenden Befund behandeln.",IIc:"Keine spezifische Blutstillung nötig.",III:"Keine spezifische Blutstillung nötig."})[r]},
  sources:[src("gib"),{t:"Studie: Forrest JA, Finlayson ND, Shearman DJ. Endoscopy in gastrointestinal bleeding. Lancet 1974;2:394–397",u:"https://pubmed.ncbi.nlm.nih.gov/4136718/"}],
  links:[["notfall","ogib"],["k","ulkus"]],
  cards:[{q:"Forrest IIa?",a:"Sichtbarer Gefäßstumpf – endoskopisch behandeln."},{q:"Forrest IIb?",a:"Haftendes Koagel – möglichst entfernen."}]
});
