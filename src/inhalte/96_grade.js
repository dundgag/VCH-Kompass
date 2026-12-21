// Nachgetragene Empfehlungsgrade aus den Langfassungen
(function(){
  const K = id => KRANKHEITEN.find(x=>x.id===id);

  // Morbus Crohn
  const c = K("crohn");
  c.s.therapie = c.s.therapie.replace(/<div class="box unsicher">.*?<\/div>$/s,
    H.unsicher("Die S3-Leitlinie Morbus Crohn (DGVS) enthält in den Kapiteln zu Therapie, Remissionserhaltung und Fisteln keine nummerierten Empfehlungen zur Stenosebehandlung (Dilatation, Strikturoplastik, Resektion), zum intraabdominellen Abszess oder zum laparoskopischen Zugang. Diese Punkte folgen hier dem üblichen chirurgischen Vorgehen und sind nicht leitlinienbelegt."));
  c.s.leitlinie =
    H.rec("A","Nichtrauchen: Patienten zur Abstinenz motivieren.","Empfehlung 5.4")+
    H.rec("A","Perianaler Abszess: vor konservativer Therapie ausschließen bzw. drainieren.","Empfehlung 6.10")+
    H.rec("A","Kinder: frühe elektive Operation erwägen bei Wachstumsverzögerung, begrenztem Befall oder anhaltender Aktivität.","Empfehlung 4.21")+
    H.rec("B","Operation als Alternative vor einer Immunsuppression erwägen.","Empfehlung 4.4")+
    H.rec("B","Postoperative Prophylaxe nach Risiko: ohne Risikofaktoren keine Erhaltungstherapie und Endoskopie nach 6 Monaten; mit Risikofaktoren Thiopurin oder Anti-TNF direkt nach der OP.","Empfehlung 5.17")+
    H.rec("B","Enterovesikale, hoch sezernierende enterokutane und retroperitoneale Fisteln: Operation.","Empfehlung 6.6")+
    H.rec("B","Komplexe perianale Fisteln: Infliximab als Primärtherapie, nachdem ein Abszess ausgeschlossen oder drainiert ist.","Empfehlung 6.3")+
    H.rec("B","Versagen der Therapie oder stark eingeschränkte Lebensqualität bei perianalem Crohn: Deviationsstoma.","Empfehlung 6.11")+
    H.recBundle("Weitere Empfehlungen (gebündelt)",[
      "Ileozäkalresektion und Infliximab bei isoliertem Ileozäkalbefall mit kurzer Anamnese und Steroidversagen gleichwertig (Konsens, 4.14).",
      "Steroide vor der OP reduzieren oder absetzen (sollte, 4.16); Ernährungsdefizite ausgleichen (sollte, 4.15).",
      "Fortführen oder Pausieren von Biologika/Thiopurinen abwägen (sollte, 4.17).",
      "Endoskopie 6–12 Monate nach Ileozäkalresektion (sollte, 3.25).",
      "Ano-, rektogenitale und urethrale Fisteln interdisziplinär in einem spezialisierten Zentrum behandeln (Konsens, 6.2); Antibiotika zur kurzfristigen Linderung möglich (0, 6.5).",
      "Asymptomatische perianale Fisteln nur ausnahmsweise operieren (6.7); sezernierende Fistel mit Faden drainieren (sollte, 6.8).",
      "Fistelverschluss nur bei endoskopischer Remission (sollte, 6.13); plastischer Verschluss oder LIFT möglich (0, 6.15); Proktektomie bei anhaltendem Versagen möglich (0, 6.12)."
    ]);

  // Colitis ulcerosa
  const u = K("colitis");
  u.s.therapie = u.s.therapie.replace(/<div class="box unsicher">.*?<\/div>$/s,
    H.unsicher("Zum toxischen Megakolon und zur Technik der Notfallkolektomie gibt es keine nummerierte Empfehlung. Der Hintergrundtext rät, Hypokaliämie und Hypomagnesiämie zu vermeiden und motilitätshemmende Medikamente abzusetzen."));
  u.s.leitlinie =
    H.rec("A","Freie oder gedeckte Perforation: Notfalloperation.","Empfehlung 6.4")+
    H.rec("A","Nicht endoskopisch resezierbare Läsionen mit Dysplasie oder Karzinom: Proktokolektomie.","Empfehlung 3.39")+
    H.rec("A","Schwerer Schub: intravenöse Steroide.","Empfehlung 4.25")+
    H.rec("B","Schwerer Schub stationär, interdisziplinär mit erfahrenem Viszeralchirurgen.","Empfehlungen 4.23, 4.24")+
    H.rec("B","Therapierefraktäre Blutung und medikamentös refraktärer fulminanter Schub: dringliche Operation; refraktärer Verlauf trotz Immunsuppression/Biologika: Operation.","Empfehlungen 6.5–6.7")+
    H.rec("B","Restaurative Proktokolektomie ist Standard, meist mit protektivem Ileostoma; J-Pouch ist der Pouch der Wahl.","Empfehlungen 6.1–6.3")+
    H.rec("B","Bei erhöhtem Risiko dreizeitig (modifiziert zweizeitig gleichwertig); minimalinvasiv mindestens gleichwertig; Pouchchirurgie nur in spezialisierten Zentren.","Empfehlungen 6.9, 6.21, 6.14")+
    H.recBundle("Weitere Empfehlungen (gebündelt)",[
      "Steroidrefraktär fulminant: Infliximab (bevorzugt mit Thiopurin), Ciclosporin oder Tacrolimus (B, 4.27); bei Verschlechterung Kolektomie (Konsens, 4.28).",
      "Keine Besserung nach 4–7 Tagen: Kolektomie kann indiziert sein, alternativ JAK-Inhibitor (0, 4.29).",
      "Rektumresektion nervenschonend und darmnah (B, 6.11); belassene Rektumschleimhaut höchstens 2 cm (6.12).",
      "Gestapelte und handgenähte Anastomose möglich, gestapelt funktionell etwas besser (0, 6.24).",
      "Keine Teilresektion bei refraktärer Kolitis, außer Ileorektostomie bei kaum entzündetem Rektum (6.23)."
    ])+
    H.rec("A","Akute Pouchitis: primär Ciprofloxacin oder Metronidazol; bei Versagen Kombination möglich (0); antibiotikarefraktär Budesonid (B).","Empfehlungen 6.28–6.30");

  // Ulkus
  const k = K("ulkus");
  k.s.therapie = k.s.therapie.replace(/<div class="box unsicher">.*?<\/div>$/s,"");
  k.s.therapie = k.s.therapie.replace("H.-pylori-Eradikation (z. B. Bismut-Quadrupeltherapie); Kontrolle frühestens 4 Wochen nach Therapie (PPI vorher pausieren).",
    "H.-pylori-Eradikation, bevorzugt Bismut-Quadrupeltherapie über mindestens 10 Tage; Erfolgskontrolle frühestens 4 Wochen nach Antibiotika und 2 Wochen nach PPI (Atemtest oder Stuhlantigen; bei Kontrollendoskopie histologisch). Bei Blutung: orale Eradikation nach definitiver Blutstillung und Kostaufbau.");
  k.s.therapie = k.s.therapie.replace("Magenulkus endoskopisch nachkontrollieren, bis abgeheilt.","Magenulkus: mindestens 8 Biopsien aus Grund und Rand; Kontrollendoskopie mit Biopsien nach 4–8 Wochen.");
  k.s.leitlinie = H.unsicher("S2k-Leitlinie: Stärke als stark (soll), Empfehlung (sollte), offen (kann).")+
    H.rec("EK","Bei Magen- oder Duodenalulkus auf H. pylori testen (stark).","Empfehlung 6.1")+
    H.rec("EK","Erstlinie: bevorzugt Bismut-Quadrupeltherapie über mindestens 10 Tage (Empfehlung).","Empfehlung 8.4")+
    H.rec("EK","Eradikationserfolg kontrollieren: frühestens 4 Wochen nach Antibiotika, 2 Wochen nach PPI (stark).","Empfehlung 8.9")+
    H.rec("EK","Magenulkus: Kontrollendoskopie mit Biopsien nach 4–8 Wochen (stark).","Empfehlung 6.3")+
    H.rec("EK","Komplizierte Ulkusblutung: orale Eradikation nach definitiver Blutstillung; keine i. v.-Eradikation (stark).","Empfehlung 8.8")+
    H.recBundle("PPI-Prophylaxe (gebündelt)",[
      "NSAR plus weiterer Risikofaktor: PPI (stark, 10.5); Alter über 60 allein reicht nicht.",
      "Zwei Antithrombotika gleichzeitig: PPI (stark, 10.16).",
      "Nach Ulkuskomplikation und fortgesetzter NSAR- oder Antithrombotika-Therapie: PPI dauerhaft (stark, 10.8, 10.10).",
      "Vor Dauertherapie mit ASS oder NSAR bei Risikopatienten auf H. pylori testen und behandeln (stark, 6.14, 6.15)."
    ]);
  k.sources.unshift(src("ulkus")); k.sources = k.sources.filter((s,i,a)=>a.findIndex(t=>t.u===s.u)===i);

  // Schilddrüsenkarzinom
  const t = K("sd-ca");
  t.s.leitlinie = H.unsicher("Die Grade stammen aus der Konsultationsfassung 1.01 (Februar 2025); die endgültige Fassung von 2025 kann einzelne Empfehlungen abweichend formulieren. Zum medullären und anaplastischen Karzinom fand ich in den Kapiteln zu Chirurgie, Radiojod und Nachsorge keine Empfehlungen; diese Angaben folgen dem üblichen Vorgehen.")+
    H.rec("B","Thyreoidektomie beim PTC über 1 cm sowie bei Multifokalität, familiärer Form, extrathyreoidaler Ausdehnung, Metastasen oder aggressiver Variante.","Empfehlung 5.2")+
    H.rec("0","Hemithyreoidektomie in begründeten Fällen ohne Risikofaktoren.","Empfehlung 5.3")+
    H.rec("EK","cN1: zentrale Lymphadenektomie mit Thyreoidektomie.","Empfehlung 5.4")+
    H.rec("B","Prophylaktische zentrale Lymphadenektomie bei cN0-PTC über 1 cm nur mit entsprechender Expertise; keine Komplettierungs-Dissektion nach zufälligem cN0-Befund.","Empfehlungen 5.5, 5.6")+
    H.rec("EK","Laterale Dissektion bei Oberpoltumor, ausgedehntem zentralem Befall oder lateralen Metastasen; keine routinemäßige prophylaktische laterale Dissektion.","Empfehlungen 5.7, 5.8")+
    H.rec("EK","Mikrokarzinom ohne Risikofaktoren: aktive Überwachung (über 30 Jahre, nach Aufklärung) oder Hemithyreoidektomie; mit Risikofaktoren Thyreoidektomie.","Empfehlungen 5.13–5.15")+
    H.rec("A","Intraoperatives Neuromonitoring bei beidseitiger Schilddrüsenoperation; kontinuierliches Monitoring bei besonderem Risiko bevorzugt.","Empfehlung 5.30")+
    H.recBundle("Follikuläres, onkozytäres und gering differenziertes Karzinom (EK)",[
      "Minimal invasives FTC unter 4 cm ohne Angioinvasion: nur Hemithyreoidektomie; keine prophylaktische Lymphadenektomie (5.19, 5.20).",
      "Minimal invasives FTC mit Angioinvasion oder ab 4 cm sowie breit invasives FTC: totale Thyreoidektomie (5.21, 5.23).",
      "Breit invasives FTC mit Lymphknotenmetastasen: zentrale Kompartmentresektion (5.24).",
      "Onkozytäres Karzinom: Thyreoidektomie unabhängig von der Tumorgröße (5.25).",
      "Gering differenziertes Karzinom: vollständige Resektion mit systematischer Kompartmentresektion, auch bei M1 (5.27)."
    ])+
    H.recBundle("Radiojodtherapie (gebündelt)",[
      "Entscheidung im interdisziplinären Tumorboard (EK, 5.31).",
      "Zufälliges unifokales Mikrokarzinom ohne Risikofaktoren: keine weitere ablative Therapie (A, 5.32).",
      "pT2 pNx/1 oder pT3: adjuvante Radiojodtherapie (B, 5.37); pT4: Radiojodtherapie (A, 5.38).",
      "Minimal invasives FTC ohne Angioinvasion: keine Radiojodtherapie; mit Angioinvasion oder breit invasiv: Radiojodtherapie (EK, 5.40–5.42)."
    ]);

  // Analfistel
  const f = K("fistel");
  f.s.leitlinie = f.s.leitlinie.replace(/<div class="box unsicher">Die Fistel-Empfehlungen.*?<\/div>/s,"").replace(/<div class="box unsicher"><b class="lbl">Unsicher<\/b>Die Fistel-Empfehlungen sind hier nach der Patientenfassung.*?<\/div>/s,"")+
    `<div class="group-title">Analfistel (S3, Version 3.1)</div>`+
    H.rec("A","Oberflächliche Fisteln spalten; großzügige Spaltung transsphinktärer Fisteln mit mehr als einem Drittel Schließmuskel ohne Rekonstruktion vermeiden.","Empfehlung 5")+
    H.rec("B","Endosonografie zur Beurteilung des Schließmuskels; MRT bei komplexen, Rezidiv- oder extra-/suprasphinktären Fisteln möglich.","Empfehlung 3")+
    H.rec("B","Verschiebelappen evidenzbasiert; Muskel-Mukosa-Lappen bevorzugt.","Empfehlung 9")+
    H.rec("B","Sphinkterrekonstruktion nach Spaltung bei hohen Fisteln nur ausgewählt und durch Erfahrene.","Empfehlung 10")+
    H.rec("0","LIFT als Alternative zum Lappen bei hohen transsphinktären Fisteln.","Empfehlung 11")+
    H.rec("B","Verfahren individuell wählen; bei komplexen Fisteln schließmuskelschonend.","Empfehlung 27")+
    H.recBundle("Weitere (gebündelt)",[
      "Klassifikation nach Parks (EK, 1). Fistel mit Beschwerden in der Regel operieren; Sondierung und Anfärben intraoperativ; Manometrie nicht routinemäßig (EK, 2).",
      "Laser/Radiofrequenz nur bei oberflächlichen Fisteln (EK, 17).",
      "Extrasphinktäre Fisteln: MRT/Endosonografie, schließmuskelschonend (EK, 21).",
      "Allgemein- oder Regionalanästhesie, keine Lokalanästhesie (EK, 22).",
      "Kein schneidender Faden (Inkontinenzrisiko)."
    ]);
})();
