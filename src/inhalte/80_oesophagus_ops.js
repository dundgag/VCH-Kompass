// GERD, Achalasie, Fundoplicatio, Sigmaresektion, Stomaanlage
fill("k","gerd",{
  syn:["Refluxkrankheit","Hiatushernie","Barrett","Sodbrennen"],
  s:{
    kurz:`<ul>
      <li>Typische Beschwerden ohne Alarmsymptome: <b>PPI 4–8 Wochen</b>.</li>
      <li><b>ÖGD</b> bei Alarmsymptomen (Dysphagie, Gewichtsverlust, Blutung, Anämie) oder Versagen der Therapie.</li>
      <li><b>Vor einer Antirefluxoperation:</b> Impedanz-pH-Metrie und hochauflösende Manometrie.</li>
      <li><b>Operation anbieten</b> bei langjährig gesichertem oder kompliziertem Reflux (LA C/D, Stenose), PPI-Unverträglichkeit; symptomatische paraösophageale Hernie und Up-side-down-Magen operieren.</li>
      <li>Standard: <b>laparoskopische Fundoplicatio</b> durch spezialisierte Chirurgen; kein routinemäßiges Netz am Hiatus.</li>
    </ul>`,
    definition:`<p>Rückfluss von Mageninhalt in die Speiseröhre mit Beschwerden oder Schäden. Erosive Form (Refluxösophagitis, Los-Angeles A–D) und nicht erosive Form (NERD). Häufige Erkrankung des oberen Verdauungstrakts.</p>`,
    anatomie:`<ul><li><b>Antirefluxbarriere:</b> unterer Ösophagussphinkter, Zwerchfellschenkel (Hiatus), His-Winkel, intraabdominelle Länge der Speiseröhre.</li><li><b>Hiatushernie:</b> Typ I axial (Gleithernie, häufigste), Typ II paraösophageal, Typ III gemischt, Typ IV mit anderen Organen; Up-side-down-Magen als Extremform.</li></ul>`,
    entstehung:`<ol><li>Die Barriere wird schwächer: vorübergehende Erschlaffungen des Sphinkters, niedriger Ruhedruck, Hiatushernie (Sphinkter rutscht aus dem Zwerchfellring).</li><li>Saurer Mageninhalt (auch Galle) läuft hoch, besonders im Liegen und nach Mahlzeiten; Übergewicht erhöht den Druck im Bauch.</li><li>Die Schleimhaut entzündet sich (Ösophagitis), später Stenose oder Umbau zum <b>Barrett-Epithel</b> mit Karzinomrisiko.</li></ol>`,
    klinik:`<p>Sodbrennen, saures Aufstoßen, Regurgitation; extraösophageal Husten, Heiserkeit, Asthma. Alarmsymptome: Dysphagie, Gewichtsverlust, Blutung, Anämie, Erbrechen.</p>`,
    diagnostik:`<ol><li>Probatorische PPI-Therapie bei typischen Beschwerden.</li><li>ÖGD bei Alarmsymptomen oder Therapieversagen; bei jahrelangen Beschwerden zur Barrett-Suche.</li><li>Impedanz-pH-Metrie bei PPI-refraktären Beschwerden und vor einer Operation.</li><li>Hochauflösende Manometrie vor einer Operation (Motilitätsstörung, z. B. Achalasie, ausschließen).</li></ol>`,
    klassifikation:`<p>Los-Angeles-Klassifikation der Refluxösophagitis: A (Erosionen unter 5 mm) bis D (über 75 % der Zirkumferenz).</p>`,
    therapie:`<ul>
      <li><b>PPI</b> 4–8 Wochen; bei unkomplizierter GERD danach bedarfsorientiert; bei komplizierter GERD Dauertherapie; nicht mehr nötige PPI beenden.</li>
      <li><b>Operation</b> (laparoskopische Fundoplicatio mit Hiatoplastik) bei langjährig gesichertem oder kompliziertem Reflux, PPI-Unverträglichkeit; nicht alle Kriterien müssen erfüllt sein. Durch spezialisierte Antirefluxchirurgen.</li>
      <li><b>Paraösophageale Hernie</b> mit Beschwerden und Up-side-down-Magen: chirurgisch.</li>
      <li><b>Netz am Hiatus</b> nicht routinemäßig; je nach Defektgröße.</li>
      <li>Magnetische Sphinkteraugmentation bei genauer Indikation möglich.</li>
      <li>Rezidiv ohne anatomische Komplikation: zuerst wieder PPI; Revision interdisziplinär entscheiden.</li>
    </ul>`,
    komplikationen:`<p>Ösophagitis, peptische Stenose, Blutung, Barrett-Ösophagus, Adenokarzinom.</p>`,
    nachsorge:`<p>Barrett ohne Dysplasie: Kontrolle nach 1 Jahr, dann alle 3–5 Jahre; Vierquadrantenbiopsien etwa alle 1–2 cm.</p>`,
    stimmt:H.stimmt("Jede Hiatushernie gehört operiert","stimmt nicht","Eine axiale Gleithernie ohne Beschwerden ist keine OP-Indikation. Operiert werden symptomatische paraösophageale Hernien und der Up-side-down-Magen.")+
      H.stimmt("Ohne pH-Metrie direkt fundoplizieren, wenn PPI helfen","stimmt nicht","Vor der Operation sollen Impedanz-pH-Metrie und hochauflösende Manometrie erfolgen (stark)."),
    pruefung:`<ul><li>Elemente der Antirefluxbarriere?</li><li>Diagnostik vor Fundoplicatio?</li><li>Hiatushernien-Typen?</li></ul>`,
    leitlinie:H.unsicher("S2k-Leitlinie: Empfehlungsstärke stark (soll), Empfehlung (sollte), offen (kann), hier als Expertenkonsens mit Stärke in Klammern.")+
      H.rec("EK","ÖGD bei Alarmsymptomen oder erfolgloser empirischer Therapie (stark).","3.5")+
      H.rec("EK","Präoperativ Impedanz-pH-Metrie und hochauflösende Manometrie (stark).","5.2, 5.3")+
      H.rec("EK","Laparoskopische Fundoplicatio als Operation der ersten Wahl (stark), durch spezialisierte Chirurgen (stark).","5.5, 5.12")+
      H.rec("EK","Keine routinemäßige Netzverstärkung des Hiatus (stark).","5.7")+
      H.rec("EK","Operation anbieten bei langjährig gesicherter oder komplizierter GERD (Empfehlung); symptomatische paraösophageale Hernie operieren (Empfehlung).","5.1, 5.8")
  },
  sources:[src("gerd")],
  links:[["op","fundoplicatio"],["k","oesophagus-ca"],["k","achalasie"]],
  cards:[{q:"Diagnostik vor Antirefluxoperation?",a:"Impedanz-pH-Metrie und hochauflösende Manometrie (beide stark)."},{q:"Netz am Hiatus bei Fundoplicatio?",a:"Nicht routinemäßig; je nach Defektgröße (stark)."},{q:"Welche Hiatushernien werden operiert?",a:"Symptomatische paraösophageale Hernien und Up-side-down-Magen."}],
  quiz:[{q:"Patient mit Reflux, PPI wirken gut, Wunsch nach OP. Was fehlt vor der Fundoplicatio?",o:["CT Thorax","Impedanz-pH-Metrie und Manometrie","Koloskopie","Szintigrafie"],c:1,e:"Vor der OP soll pathologischer Reflux nachgewiesen und eine Motilitätsstörung ausgeschlossen werden."}]
});

fill("k","achalasie",{
  syn:["Kardiospasmus","Heller","POEM","Ballondilatation"],
  s:{
    kurz:`<ul>
      <li>Fehlende Erschlaffung des unteren Ösophagussphinkters und fehlende Peristaltik: <b>Dysphagie für Festes und Flüssiges</b>, Regurgitation, Gewichtsverlust.</li>
      <li><b>Diagnose:</b> hochauflösende Manometrie (Chicago-Typen I–III); Endoskopie, um eine <b>Pseudoachalasie</b> (Tumor) auszuschließen; Breischluck.</li>
      <li><b>Therapie:</b> pneumatische Dilatation, laparoskopische Heller-Myotomie mit partieller Fundoplicatio oder POEM; bei Typ III bevorzugt POEM.</li>
      <li>Botulinumtoxin nur für Patienten, die für andere Verfahren nicht infrage kommen.</li>
    </ul>`,
    definition:`<p>Seltene primäre Motilitätsstörung der Speiseröhre durch Verlust hemmender Nervenzellen im Plexus myentericus.</p>`,
    entstehung:`<ol><li>Hemmende Neurone (NO, VIP) im Plexus myentericus gehen verloren (vermutlich autoimmun).</li><li>Der untere Sphinkter erschlafft beim Schlucken nicht mehr; die Peristaltik fällt aus.</li><li>Speisen stauen sich, die Speiseröhre weitet sich (Megaösophagus).</li><li>Folgen: Regurgitation, Aspiration, Gewichtsverlust; langfristig erhöhtes Plattenepithelkarzinomrisiko.</li></ol>`,
    klinik:`<p>Dysphagie für Festes und Flüssiges von Beginn an (anders als beim Tumor), Regurgitation unverdauter Nahrung, nächtlicher Husten, retrosternaler Schmerz (besonders Typ III), Gewichtsverlust.</p>`,
    diagnostik:`<ol><li>ÖGD: Pseudoachalasie (Kardiakarzinom) ausschließen.</li><li>Hochauflösende Manometrie: erhöhter integrierter Relaxationsdruck, Typ I (keine Kontraktion), Typ II (panösophageale Druckerhöhung), Typ III (spastisch).</li><li>Breischluck: „Sektglas“- bzw. Vogelschnabelform.</li></ol>`,
    therapie:`<ul><li><b>Pneumatische Dilatation</b>: schrittweise; Perforationsrisiko.</li><li><b>Laparoskopische Heller-Myotomie</b> mit partieller Fundoplicatio (Dor oder Toupet) gegen Reflux.</li><li><b>POEM</b> (perorale endoskopische Myotomie): ähnlich wirksam, mehr Reflux danach; bevorzugt bei Typ III, weil die Myotomie länger nach oral reichen kann.</li><li><b>Botulinumtoxin</b>: kurz wirksam, für nicht operable Patienten.</li></ul>`+H.unsicher("Eine deutsche Achalasie-Leitlinie gibt es nicht; Grundlage ist die europäische Leitlinie 2020 (UEG/ESNM)."),
    stimmt:H.stimmt("Heller-Myotomie ohne Fundoplicatio reicht","nicht empfohlen","Nach der Myotomie fehlt die Barriere; eine partielle Fundoplicatio senkt den Reflux."),
    pruefung:`<ul><li>Chicago-Typen der Achalasie?</li><li>Was ist eine Pseudoachalasie?</li><li>Heller vs. POEM?</li></ul>`
  },
  sources:[src("achalasie")],
  links:[["k","gerd"],["k","oesophagus-ca"],["op","fundoplicatio"]],
  cards:[{q:"Achalasie: Warum Endoskopie vor Therapie?",a:"Pseudoachalasie (z. B. Kardiakarzinom) ausschließen."},{q:"Bevorzugte Therapie bei Achalasie Typ III?",a:"POEM."}]
});

fill("op","fundoplicatio",{
  syn:["Nissen","Toupet","Hiatoplastik","Antirefluxoperation"],
  s:{
    indikation:`<ul><li>Gesicherte (pH-Metrie) oder komplizierte GERD, PPI-Unverträglichkeit, Volumenreflux; symptomatische paraösophageale Hernie, Up-side-down-Magen.</li><li>Vorher Manometrie: Motilitätsstörung ausschließen.</li></ul>`,
    aufklaerung:`<ul><li><b>Typisch:</b> vorübergehende Schluckbeschwerden, Blähungen, nicht aufstoßen oder erbrechen können (Gas-Bloat).</li><li><b>Schwer:</b> anhaltende Dysphagie, Verletzung von Magen, Speiseröhre, N. vagus, Milz; Pneumothorax; Rezidiv; Revision.</li></ul>`,
    lagerung:`<ul><li>Beinspreizlage, Anti-Trendelenburg; Leberhaken.</li><li>Trokare im Oberbauch.</li></ul>`,
    schritte:`<ol><li>Hiatus darstellen, Bruchsack lösen, Ösophagus zirkulär mobilisieren (Vagusäste schonen), ausreichende intraabdominelle Länge.</li><li>Kurze Magengefäße bei Bedarf durchtrennen, damit der Fundus spannungsfrei ist.</li><li><b>Hiatoplastik</b>: Zwerchfellschenkel hinter der Speiseröhre nähen; Netz nur nach Defektgröße.</li><li><b>Fundoplicatio</b>: Nissen (360°, locker, kurz) oder Toupet (270° hintere Teilmanschette).</li></ol>`,
    kritisch:`<ul><li>Nn. vagi (vorn und hinten).</li><li>Pleura (Pneumothorax), Aorta, Perikard.</li><li>Milz bei kurzen Magengefäßen.</li><li>Zu enge oder zu lange Manschette: Dysphagie.</li></ul>`,
    komplikationen:`<ul><li>Dysphagie: meist vorübergehend; bei Persistenz Dilatation oder Revision.</li><li>Manschettenmigration („Slipped Nissen“), Rezidivhernie.</li></ul>`,
    nachbehandlung:`<p>Weiche Kost einige Wochen, kleine Mahlzeiten; frühe Kontrolle bei Dysphagie.</p>`,
    pruefung:`<ul><li>Nissen vs. Toupet?</li><li>Warum Manometrie vor der Operation?</li></ul>`
  },
  sources:[src("gerd")],
  links:[["k","gerd"],["k","achalasie"]],
  cards:[{q:"Nissen vs. Toupet?",a:"Nissen 360° Manschette; Toupet 270° hintere Teilmanschette (weniger Dysphagie)."}]
});

fill("op","sigmaresektion",{
  syn:["Sigmaresektion","Hartmann","Divertikelchirurgie"],
  s:{
    indikation:`<ul><li><b>Divertikulitis:</b> freie Perforation (2c, Notfall), Fistel/Stenose (3c), nach Makroabszess (2b) im Intervall, rezidivierend mit eingeschränkter Lebensqualität (3b).</li><li><b>Sigmakarzinom:</b> onkologisch mit zentraler Absetzung der AMI.</li></ul>`,
    aufklaerung:`<ul><li><b>Typisch:</b> Wundinfektion, Darmatonie, Blutung.</li><li><b>Schwer:</b> Anastomoseninsuffizienz, Stoma (vorübergehend oder dauerhaft), Verletzung von linkem Harnleiter, Blase, Milz; Störung von Blasen- und Sexualfunktion; Narbenhernie.</li></ul>`,
    lagerung:`<ul><li>Steinschnitt- bzw. Beinspreizlage, Kopftief und Kippung nach rechts; Zugang zum Anus für Klammernahtgerät.</li></ul>`,
    schritte:`<ol>
      <li>Exploration.</li>
      <li>Gefäßversorgung: bei Divertikulitis darmnah oder nach Hausstandard; beim Karzinom zentral an der AMI.</li>
      <li>Mobilisation medial-to-lateral; <b>linken Harnleiter und Gonadengefäße</b> darstellen.</li>
      <li>Mobilisation der linken Flexur, wenn nötig für Spannungsfreiheit.</li>
      <li><b>Distale Absetzung im oberen Rektum</b> (Divertikulitis: Rezidivrisiko senken; das ganze Sigma bis ins Rektum entfernen).</li>
      <li>Descendorektostomie mit Zirkularstapler; Dichtigkeitsprobe; Durchblutung prüfen.</li>
      <li>Notfall mit Peritonitis: primäre Anastomose mit Ileostoma oder Hartmann (Sepsis, Instabilität).</li>
    </ol>`+H.unsicher("Absetzungshöhe und Gefäßnähe bei Divertikulitis sind teils hausabhängig; die S3-Leitlinie bevorzugt minimalinvasiv und regelt die Notfall-Varianten."),
    kritisch:`<ul><li>Linker Harnleiter und Gonadengefäße.</li><li>Plexus hypogastricus superior an der AMI-Wurzel.</li><li>Milz bei der Flexurmobilisation.</li><li>Durchblutung des Descendens (Riolan, Randarkade).</li></ul>`,
    komplikationen:`<ul><li>Anastomoseninsuffizienz: siehe Notfälle.</li><li>Harnleiterverletzung: bei Erkennen sofort versorgen (Urologie).</li></ul>`,
    nachbehandlung:`<p>ERAS; keine Routine-Drainage; Hartmann-Rückverlagerung nach Erholung planen.</p>`,
    pruefung:`<ul><li>Warum bei Divertikulitis bis ins obere Rektum resezieren?</li><li>Hartmann vs. primäre Anastomose?</li></ul>`
  },
  sources:[src("divertikel"), src("krk")],
  links:[["k","divertikulitis"],["k","crc"],["op","stoma"],["notfall","insuffizienz"]],
  cards:[{q:"Distale Absetzung bei Sigmaresektion wegen Divertikulitis?",a:"Im oberen Rektum, damit kein Sigmarest bleibt (Rezidivrisiko)."}]
});

fill("op","stoma",{
  syn:["Ileostoma","Kolostoma","doppelläufiges Stoma","endständiges Stoma"],
  s:{
    indikation:`<ul><li><b>Protektiv</b> (meist doppelläufiges Ileostoma) nach tiefer Rektumanastomose.</li><li><b>Endständig</b>: Hartmann (Kolostoma), Rektumexstirpation (Kolostoma), Proktokolektomie (Ileostoma).</li><li><b>Entlastend</b>: Ileus bei inoperablem Tumor, Fisteln, schwere perianale Erkrankung.</li></ul>`,
    aufklaerung:`<ul><li>Hautprobleme, Undichtigkeit, High Output mit Austrocknung (Ileostoma), Nekrose, Retraktion, Prolaps, Stenose, parastomale Hernie; Rückverlagerung mit eigener OP.</li><li>Psychische Belastung, Stomatherapie und Hilfsmittel.</li></ul>`,
    lagerung:`<p>Stelle <b>vorher</b> im Sitzen, Stehen und Liegen anzeichnen; im M. rectus, fern von Falten, Narben, Gürtellinie und Knochenvorsprüngen.</p>`,
    schritte:`<ol><li>Kreisrunde Hautexzision an der markierten Stelle, Subkutis bis zur Faszie.</li><li>Vordere Rektusscheide kreuzförmig eröffnen, Muskel stumpf spreizen, hintere Scheide und Peritoneum eröffnen – Durchtritt etwa zwei Querfinger.</li><li>Darm spannungsfrei und ohne Torsion durchziehen; beim doppelläufigen Stoma ggf. Reiter.</li><li>Darm eröffnen und evertierend an der Haut fixieren; <b>Ileostoma prominent</b> (etwa 2 cm), Kolostoma flach.</li></ol>`,
    kritisch:`<ul><li>Durchblutung des Darms (Mesenterium nicht abschnüren).</li><li>Torsion, zu enge oder zu weite Faszienlücke (Ischämie bzw. Hernie/Prolaps).</li><li>Epigastrische Gefäße beim Durchtritt durch den Rektus.</li></ul>`,
    komplikationen:`<ul><li>Nekrose: Tiefe prüfen; unter Faszienniveau Revision.</li><li>High Output: Flüssigkeit, Elektrolyte, Loperamid, ggf. Rückverlagerung vorziehen.</li><li>Parastomale Hernie: häufig; Netzversorgung bei Beschwerden.</li></ul>`,
    nachbehandlung:`<p>Stomatherapie, Schulung, Hilfsmittelversorgung; Rückverlagerung des protektiven Ileostomas nach Kontrolle der Anastomose.</p>`+H.unsicher("Eine AWMF-Leitlinie zur Stomaanlage gibt es nicht; die Schritte folgen allgemeinem chirurgischen Standard."),
    pruefung:`<ul><li>Wie markieren Sie eine Stomaposition?</li><li>Warum ist ein Ileostoma prominent?</li><li>Komplikationen von Stomata?</li></ul>`
  },
  sources:[src("krk")],
  links:[["periop","stomaversorgung"],["op","tme"],["op","sigmaresektion"]],
  cards:[{q:"Stoma-Durchtritt: durch welchen Muskel?",a:"Durch den M. rectus abdominis (weniger Hernien und Prolaps)."}]
});
