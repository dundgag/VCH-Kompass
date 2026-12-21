// Perioperativ: Präoperative Anämie (PBM) und postoperative Schmerztherapie
(function(){
  const i = PERIOP.findIndex(e=>e.id==="ernaehrung");
  PERIOP.splice(i+1,0, plan("anaemie","Präoperative Anämie und Patient Blood Management"), plan("schmerz","Postoperative Schmerztherapie"));
})();

fill("periop","anaemie",{
  syn:["Patient Blood Management","PBM","Eisenmangel","Ferritin","Transferrinsättigung","Eisen i. v.","Erythropoetin","Transfusion"],
  s:{
    kurz:`<ul>
      <li><b>Anämie</b> nach WHO: Hb unter 12 g/dl bei Frauen, unter 13 g/dl bei Männern (Schwangere unter 11 g/dl).</li>
      <li>Die präoperative Anämie ist ein <b>eigener Risikofaktor</b> für Sterblichkeit und Transfusion, nach der neuen Auswertung auch bei Frauen und über 65-Jährigen.</li>
      <li>Hb vor jedem Eingriff bestimmen, bei dem die Transfusionswahrscheinlichkeit über 10 % liegt; Diagnostik am besten <b>4–6 Wochen vor der elektiven OP</b>.</li>
      <li>Bei Anämie: Blutbild mit MCV/MCH, dazu <b>Ferritin und Transferrinsättigung</b> aus derselben Probe.</li>
      <li><b>Eisenmangel ursachengerecht behandeln:</b> Mehr als 3 Monate Zeit: zuerst oral. Wenig Zeit oder Unverträglichkeit: intravenös.</li>
      <li><b>Erythropoetin</b> bei Anämie chronischer Erkrankung oder renaler Anämie; Empfehlung zur Transfusionssenkung jetzt Grad A.</li>
    </ul>`,
    inhalt:`<p><b>Patient Blood Management</b> hat drei Säulen: Anämie vor der OP erkennen und behandeln, Blutverlust während und nach der OP gering halten, und Transfusionen nur nach klarer Indikation geben. Diese Leitlinie behandelt die erste Säule.</p>`+
      H.tbl(["Schritt","Vorgehen"],[
        ["Wer?","Erwachsene vor elektiver OP mit erhöhter Transfusionswahrscheinlichkeit (über 10 %)."],
        ["Wann?","Idealerweise 4–6 Wochen vor dem Eingriff, damit Zeit für die Therapie bleibt."],
        ["Basis","Hb, Blutbild mit MCV und MCH zur ersten Einordnung."],
        ["Eisenstatus","Ferritin und Transferrinsättigung (TSAT) aus derselben Probe."],
        ["Erweitert","Je nach Verdacht Kreatinin/GFR, CRP, EPO, Hepcidin, LDH, Bilirubin, Haptoglobin."],
        ["Absoluter Eisenmangel","Ferritin unter 30 µg/l und TSAT unter 20 % (bei Nierenerkrankung höhere Ferritingrenzen)."],
        ["Eisen oral","Erste Wahl, wenn mehr als 3 Monate bis zur OP bleiben."],
        ["Eisen i. v.","Bei Unverträglichkeit oral oder kurzer Zeit bis zur OP; auf Überempfindlichkeitsreaktionen achten."],
        ["ESA","Bei Anämie chronischer Erkrankung oder renaler Anämie; bei begleitendem Eisenmangel zusätzlich Eisen (Expertenmeinung)."]
      ],true)+
      `<p><b>Was die Behandlung bringt:</b> Eisen senkt die Transfusionshäufigkeit, besonders deutlich, wenn vorher ein Eisenmangel nachgewiesen wurde. ESA senken die Transfusionswahrscheinlichkeit um etwa 60 %.</p>`+
      `<p><b>Neu gegenüber 2018:</b> Die alte Fassung gab keine Empfehlung für oder gegen präoperatives Eisen. Die neue Fassung sieht einen deutlichen Effekt auf Hb und Transfusionen, wenn der Eisenmangel zuerst gesichert und dann gezielt behandelt wird.</p>`+
      H.unsicher("Die Angaben stammen aus der Kurzfassung (Anästh Intensivmed 2026). Dort fehlen für die meisten Empfehlungen die formalen Grade; ausdrücklich genannt ist nur die Aufwertung der ESA-Empfehlung von B auf A. Ob eine elektive OP wegen Anämie verschoben werden soll, steht in der Kurzfassung nicht. Die Ferritin-Grenzen aus dem Algorithmus bitte an der Langfassung prüfen.")+
      H.unsicher("Zum thromboembolischen Risiko unter ESA plus Eisen gibt die Leitlinie keine Empfehlung. Die Fachinformation warnt vor erhöhtem Risiko bei hohen Hb-Werten; daher Hb engmaschig kontrollieren."),
    stimmt:H.stimmt("Präoperative Anämie ist nur ein Laborbefund","stimmt nicht","Sie ist ein eigenständiger Risikofaktor für Sterblichkeit und Transfusion.")+
      H.stimmt("Eisen vor der OP bringt nichts","stimmt nicht mehr","Die Fassung 2026 sieht einen deutlichen Effekt, wenn ein Eisenmangel vorher gesichert und gezielt behandelt wird.")+
      H.stimmt("Eisen immer intravenös","stimmt nicht","Kein Vorteil eines Wegs in der Metaanalyse. Bei mehr als 3 Monaten Zeit zuerst oral; i. v. bei Unverträglichkeit oder wenig Zeit."),
    pruefung:`<ul><li>Wie ist eine Anämie definiert, und wann sollte vor einer elektiven OP gescreent werden?</li><li>Welche Laborwerte brauchen Sie zur Abklärung, und wie definieren Sie einen absoluten Eisenmangel?</li><li>Nennen Sie die drei Säulen des Patient Blood Management.</li></ul>`
  },
  sources:[src("anaemie"), src("anaemieAI")],
  links:[["periop","eras"],["periop","ernaehrung"]],
  cards:[
    {q:"Anämie-Definition nach WHO?",a:"Hb unter 12 g/dl (Frauen), unter 13 g/dl (Männer), unter 11 g/dl (Schwangere)."},
    {q:"Wann Anämie-Diagnostik vor elektiver OP?",a:"Idealerweise 4–6 Wochen vorher; Hb bei Transfusionswahrscheinlichkeit über 10 %."},
    {q:"Absoluter Eisenmangel – Laborwerte?",a:"Ferritin unter 30 µg/l und TSAT unter 20 %."},
    {q:"Eisen oral oder i. v. vor der OP?",a:"Mehr als 3 Monate Zeit: oral. Unverträglichkeit oder wenig Zeit: intravenös."}
  ],
  quiz:[
    {q:"Welche Laborwerte gehören laut S3-Leitlinie zur Basisabklärung einer präoperativen Anämie?",o:["Nur Hb","Ferritin und Transferrinsättigung","Vitamin D und Folsäure","Haptoglobin und LDH"],c:1,e:"Ferritin und TSAT aus derselben Probe; weitere Werte je nach Verdacht."},
    {q:"Patientin, Hb 10,5 g/dl, Eisenmangel, Kolonresektion in 3 Wochen. Sinnvollste Eisengabe?",o:["Oral","Intravenös","Keine, OP abwarten","Bluttransfusion präoperativ"],c:1,e:"Bei kurzer Zeit bis zur OP wird intravenöses Eisen bevorzugt."}
  ]
});

fill("periop","schmerz",{
  syn:["Akutschmerz","Analgesie","Periduralkatheter","PDK","TAP-Block","PCA","Metamizol","NSAR","Opioide","Akutschmerzdienst"],
  s:{
    kurz:`<ul>
      <li>Schmerz <b>regelmäßig selbst einschätzen lassen</b> (bevorzugt NRS 0–10), in Ruhe und bei Belastung, und dokumentieren (A).</li>
      <li><b>Basis:</b> Nicht-Opioid-Analgetika im balancierten Konzept (A); NSAR, COX-2-Hemmer und Metamizol sind Paracetamol vorzuziehen (A).</li>
      <li><b>Opioide</b> bevorzugt oral (A); parenteral als PCA (A). Nach laparoskopischer Cholezystektomie nur als Rescue (B).</li>
      <li><b>Offene kolorektale Chirurgie:</b> kontinuierlicher thorakaler Periduralkatheter (A); geht das nicht: TAP-Block (A) oder Lidocain-Infusion (0).</li>
      <li><b>Laparoskopische Cholezystektomie:</b> Dexamethason einmalig, Wundinfiltration, Niederdruck-Pneumoperitoneum und Gas absaugen (alle A).</li>
      <li>Jede Klinik mit operativer Einheit soll einen <b>Akutschmerzdienst</b> haben (A).</li>
    </ul>`,
    inhalt:`<p><b>Warum gute Schmerztherapie chirurgisch zählt:</b> Wer Schmerzen hat, atmet flach, hustet nicht ab und mobilisiert schlecht. Das fördert Pneumonie, Thrombose und Darmatonie. Schmerztherapie ist damit Teil von ERAS.</p>`+
      `<div class="group-title">Allgemeine Empfehlungen</div>`+
      H.rec("A","Schmerz regelmäßig mit validierter eindimensionaler Skala erfassen; die Patienten schätzen selbst ein, in Ruhe und bei Belastung.","Empfehlungen 9–11")+
      H.rec("A","Nicht-Opioid-Analgetika im balancierten Konzept; NSAR, COX-2-Hemmer und Metamizol vor Paracetamol.","Kapitel 3.3.2.1")+
      H.rec("A","Opioide bevorzugt oral; parenteral als patientenkontrollierte Analgesie (PCA); Nebenwirkungen überwachen.","Kapitel 3.3.2.1")+
      H.rec("B","Ketamin bei mittleren bis größeren Eingriffen mit hohem Risiko für starke Schmerzen.","Kapitel 3.3.2.1")+
      H.rec("B","Gabapentinoide nicht routinemäßig (kein klinisch relevanter Vorteil).","Kapitel 3.3.2.1")+
      H.rec("A","Bei eingeschränkter Atmung oder Mobilisation die Schmerztherapie sofort anpassen; Empfehlung zur Schmerztherapie bei Entlassung mitgeben.","Kapitel 3.4")+
      `<div class="group-title">Viszeralchirurgie (Kapitel 4.3)</div>`+
      H.tbl(["Eingriff","Empfehlung","Grad"],[
        ["Laparoskopische Cholezystektomie","Dexamethason einmalig i. v. vor der OP","A"],
        ["","Wundrandinfiltration mit lang wirksamem Lokalanästhetikum","A"],
        ["","Niederdruck-Pneumoperitoneum (10–12 mmHg), Spülung des Gallenblasenbetts, Gas am Ende absaugen","A"],
        ["","NSAR/COX-2-Hemmer vor oder während der OP, danach fortführen","A"],
        ["","Opioide nur als Rescue","B"],
        ["Laparoskopische Sleeve-Gastrektomie","Dexamethason niedrig dosiert einmalig; Opioide als Rescue","A"],
        ["Laparoskopische Magen-OP","Intraperitoneale Instillation von Lokalanästhetikum","A"],
        ["Offene kolorektale Chirurgie","Kontinuierlicher thorakaler PDK (Lokalanästhetikum plus Opioid)","A"],
        ["","TAP-Block, wenn kein PDK möglich","A"],
        ["","Kontinuierliche präperitoneale Infusion von Lokalanästhetikum als Alternative","B"],
        ["","Lidocain-Infusion, wenn kein PDK möglich","0"],
        ["Hämorrhoidektomie","NSAR/COX-2-Hemmer perioperativ","A"],
        ["","Glukokortikoid parenteral vor der OP; Pudendusblock in Narkose","B"],
        ["","Topisches Nitroglycerin (alternativ Diltiazem); Quellmittel nach der OP","0"]
      ],true)+
      H.unsicher("Für Leistenhernie und offene Laparotomie allgemein waren im abgerufenen Teil keine eingriffsspezifischen Empfehlungen sichtbar. Die Aufklärung über das seltene Agranulozytose-Risiko unter Metamizol folgt der Fachinformation und wurde hier nicht im Detail geprüft. NSAR: Kontraindikationen (Niereninsuffizienz, Ulkus, Blutung) laut Fachinformation beachten."),
    stimmt:H.stimmt("Paracetamol ist das beste Basisanalgetikum","stimmt nicht","NSAR, COX-2-Hemmer und Metamizol sollen dem schwächer wirksamen Paracetamol vorgezogen werden (A).")+
      H.stimmt("Gabapentin gehört in jedes Schmerzkonzept","stimmt nicht","Kein klinisch relevanter Vorteil; nicht routinemäßig (B).")+
      H.stimmt("Ohne PDK keine Regionalanalgesie bei offener Kolonchirurgie","stimmt nicht","TAP-Block (A), präperitonealer Katheter (B) oder Lidocain-Infusion (0) sind Alternativen."),
    pruefung:`<ul><li>Beschreiben Sie ein Schmerzkonzept nach offener Hemikolektomie.</li><li>Welche Maßnahmen senken den Schmerz nach laparoskopischer Cholezystektomie?</li><li>Warum ist Schmerztherapie ein Teil von ERAS?</li></ul>`
  },
  sources:[src("schmerz")],
  links:[["periop","eras"],["op","cholezystektomie"],["op","hemikolektomie-re"]],
  cards:[
    {q:"Regionalanalgesie nach offener kolorektaler OP?",a:"Kontinuierlicher thorakaler PDK (A); wenn nicht möglich TAP-Block (A) oder Lidocain-Infusion (0)."},
    {q:"Schmerzarme laparoskopische Cholezystektomie – vier Maßnahmen?",a:"Dexamethason einmalig, Wundinfiltration, Niederdruck-Pneumoperitoneum, Gas absaugen (alle A); NSAR basal, Opioide nur Rescue."},
    {q:"Welche Nicht-Opioide bevorzugen?",a:"NSAR, COX-2-Hemmer und Metamizol vor Paracetamol (A)."}
  ],
  quiz:[
    {q:"Welche Applikation von Opioiden soll nach der S3-Leitlinie bevorzugt werden?",o:["Intramuskulär","Oral","Subkutan nach Bedarf","Intravenös als Bolus durch die Pflege"],c:1,e:"Oral bevorzugt (A); parenteral als PCA (A)."},
    {q:"Offene Sigmaresektion, PDK kontraindiziert. Was empfiehlt die Leitlinie mit Grad A?",o:["Gabapentin","TAP-Block","Nur Paracetamol","Intramuskuläres Piritramid"],c:1,e:"TAP-Block, wenn kein PDK möglich ist (A); Lidocain-Infusion als Option (0)."}
  ]
});
