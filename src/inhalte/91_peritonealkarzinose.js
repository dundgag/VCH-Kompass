// Peritonealkarzinose
fill("k","peritonealkarzinose",{
  syn:["Peritonealmetastasen","HIPEC","CRS","PCI","Pseudomyxoma peritonei"],
  s:{
    kurz:`<ul>
      <li>Ausbreitung von Tumorzellen auf dem Bauchfell; meist von Kolon/Rektum, Magen, Pankreas, Ovar; selten vom Peritoneum selbst (Mesotheliom, Pseudomyxoma peritonei).</li>
      <li>Ausmaß mit dem <b>Peritonealkarzinose-Index (PCI)</b> beschreiben (0–39).</li>
      <li>Bei ausgewählten Patienten mit begrenzter Ausbreitung: <b>komplette zytoreduktive Chirurgie (CRS)</b> in einem spezialisierten Zentrum; Indikation in der Tumorkonferenz.</li>
      <li>Nutzen der <b>HIPEC</b> beim kolorektalen Karzinom nicht gesichert (Oxaliplatin-HIPEC in PRODIGE 7 ohne Vorteil); beim Magenkarzinom außerhalb von Studien zurückhaltend.</li>
      <li>Pseudomyxoma peritonei (meist aus LAMN): CRS + HIPEC als Standard in Zentren.</li>
    </ul>`,
    definition:`<p>Metastasen auf dem parietalen und viszeralen Peritoneum. Beim kolorektalen Karzinom haben schon bei Diagnose ein Teil der Patienten Peritonealmetastasen, bei Rezidiven noch mehr. Die Prognose war früher sehr schlecht; heute leben ausgewählte Patienten nach kompletter Zytoreduktion deutlich länger.</p>`,
    anatomie:`<p>Der PCI teilt den Bauch in 13 Regionen (9 Abdominalregionen und 4 Dünndarmabschnitte). Jede Region bekommt 0–3 Punkte nach Größe der größten Läsion; Summe 0–39.</p>`,
    entstehung:`<ol><li>Tumorzellen lösen sich aus dem Primärtumor (Serosadurchbruch, T4, Perforation, Tumoreröffnung bei OP).</li><li>Sie verteilen sich mit der Bauchflüssigkeit, bevorzugt an Stellen mit Resorption und Schwerkraft (Omentum, Douglas, rechte Zwerchfellkuppel).</li><li>Sie haften am Peritoneum, wachsen ein und bilden Knoten; Aszites und Darmverklebungen folgen.</li><li>Komplikationen: Ileus, Aszites, Kachexie.</li></ol>`,
    klinik:`<p>Lange beschwerdearm; später Aszites, Völlegefühl, Ileus, Gewichtsverlust.</p>`,
    diagnostik:`<ol><li>CT (unterschätzt kleine Herde), MRT mit Diffusion; ggf. PET-CT.</li><li><b>Staging-Laparoskopie</b> zur Bestimmung des PCI und der Resektabilität (Dünndarm!).</li><li>Tumormarker; Histologie (Siegelringzellen, schlechte Differenzierung sind ungünstig).</li></ol>`,
    klassifikation:`<p>PCI (0–39) und Vollständigkeit der Zytoreduktion (CC-0 = kein sichtbarer Rest, CC-1 = Reste unter 2,5 mm, CC-2/3 = größere Reste).</p>`,
    therapie:`<ul>
      <li><b>Systemische Chemotherapie</b> ist Grundlage.</li>
      <li><b>CRS</b> (Peritonektomie und Organresektionen) nur, wenn eine komplette Zytoreduktion (CC-0) realistisch ist; entscheidend ist eine begrenzte Ausbreitung (niedriger PCI, kein diffuser Dünndarmbefall, keine ausgedehnten anderen Metastasen).</li>
      <li><b>HIPEC</b>: beheizte Chemotherapie im Bauch direkt nach CRS. Kolorektal: Stellenwert ungeklärt; Magen: nur ausgewählt/in Studien; Pseudomyxoma peritonei: Standard.</li>
      <li>Behandlung in zertifizierten Zentren (DGAV) mit Dokumentation im HIPEC-Register.</li>
      <li>Palliativ: Systemtherapie, Aszitespunktion, ggf. PIPAC in Studien, Entlastung bei Ileus.</li>
    </ul>`+H.unsicher("Die PCI-Grenzwerte für eine sinnvolle CRS werden je nach Tumor unterschiedlich angegeben (beim kolorektalen Karzinom in der Literatur z. B. unter 17 bis unter 20, beim Magenkarzinom niedriger, z. B. unter 12). Eine eigene deutsche Leitlinie zur Peritonealkarzinose gibt es nicht; die Aussagen stammen aus den Organleitlinien und Übersichtsarbeiten."),
    komplikationen:`<p>Nach CRS/HIPEC: Anastomoseninsuffizienz, Darmperforation, Fisteln, Blutung, Infektionen, Nierenschädigung und Knochenmarkhemmung durch die Chemotherapie.</p>`,
    stimmt:H.stimmt("Peritonealkarzinose heißt immer palliativ","stimmt nicht mehr","Bei ausgewählten Patienten mit begrenztem Befall und kompletter Zytoreduktion ist ein langes Überleben möglich.")+
      H.stimmt("HIPEC ist der entscheidende Teil","beim KRK unklar","Für das kolorektale Karzinom ist die komplette Zytoreduktion entscheidend; der Zusatznutzen der Oxaliplatin-HIPEC wurde in PRODIGE 7 nicht gezeigt."),
    pruefung:`<ul><li>Was ist der PCI?</li><li>Was bedeutet CC-0?</li><li>Welche Rolle spielt die HIPEC beim kolorektalen Karzinom?</li><li>Was ist ein Pseudomyxoma peritonei?</li></ul>`
  },
  sources:[src("krk"), src("magen"), src("lamn"),
    {t:"Studie: Quénet F et al. Cytoreductive surgery plus hyperthermic intraperitoneal chemotherapy versus cytoreductive surgery alone for colorectal peritoneal metastases (PRODIGE 7). Lancet Oncol 2021;22:256–266",u:"https://pubmed.ncbi.nlm.nih.gov/33476595/"},
    {t:"Übersicht: Chirurgische Therapie peritonealer Metastasen kolorektaler Karzinome. Chirurg 2022",u:"https://doi.org/10.1007/s00104-022-01694-9"}],
  links:[["k","crc"],["k","magen-ca"],["k","appendizitis"],["k","peritonitis"]],
  cards:[
    {q:"Was ist der PCI?",a:"Peritonealkarzinose-Index: 13 Regionen × 0–3 Punkte, Summe 0–39."},
    {q:"Was bedeutet CC-0?",a:"Komplette Zytoreduktion ohne sichtbaren Tumorrest."},
    {q:"HIPEC beim kolorektalen Karzinom – gesicherter Vorteil?",a:"Nein; Oxaliplatin-HIPEC zeigte in PRODIGE 7 keinen Zusatznutzen zur CRS."}
  ]
});
