// Onkologie-Block Teil 2: Magenkarzinom, Ösophaguskarzinom, Gastrektomie, Ösophagektomie, Siewert
fill("k","magen-ca",{
  syn:["Magenkrebs","AEG","Kardiakarzinom"],
  s:{
    kurz:`<ul>
      <li><b>Diagnose:</b> hochauflösende Endoskopie mit Biopsien aus allen verdächtigen Stellen.</li>
      <li><b>Staging:</b> Endosonografie (bei kurativer Absicht), CT von Thorax und Abdomen mit Magendistension; vor neoadjuvanter Therapie bei cT3/cT4 <b>Staging-Laparoskopie</b> mit Spülzytologie. Kein Routine-PET-CT.</li>
      <li><b>Frühkarzinom</b> mit allen Standardkriterien: endoskopische En-bloc-Resektion.</li>
      <li><b>cT3/cT4 und/oder N+:</b> <b>perioperative Chemotherapie</b> (Standard FLOT), dann Operation.</li>
      <li><b>Operation:</b> subtotale oder totale Gastrektomie mit Sicherheitsabstand (3 cm intestinal, 5 cm diffus) und <b>D2-Lymphadenektomie</b>; mindestens 25 Lymphknoten.</li>
      <li>Behandlung in zertifizierten oder vergleichbar erfahrenen Zentren.</li>
    </ul>`,
    definition:`<ul>
      <li>Fast alle Magenkarzinome sind <b>Adenokarzinome</b>. Die Leitlinie gilt auch für die Adenokarzinome des ösophagogastralen Übergangs (AEG).</li>
      <li><b>Laurén-Klassifikation:</b> intestinaler Typ (drüsig, wächst eher abgegrenzt) und diffuser Typ (einzelne Zellen, z. B. Siegelringzellen, wachsen weit in die Wand; Extremform Linitis plastica).</li>
      <li><b>Risikofaktoren:</b> Helicobacter pylori (wichtigster), salzkonservierte Speisen und verarbeitetes Fleisch, Rauchen, familiäre Belastung, perniziöse Anämie, frühere Magenteilresektion.</li>
      <li>Erkrankung vor dem 50. Lebensjahr oder familiäre Häufung: an eine erbliche Form denken und humangenetisch beraten.</li>
    </ul>`,
    anatomie:`<ul>
      <li><b>Arterien:</b> A. gastrica sinistra (aus dem Truncus coeliacus), A. gastrica dextra (meist aus der A. hepatica propria), Aa. gastroomentales dextra und sinistra, Aa. gastricae breves aus der A. lienalis.</li>
      <li><b>Lymphknoten</b> folgen den Gefäßen. D1 umfasst die Stationen direkt am Magen (an der kleinen und großen Kurvatur), D2 zusätzlich die Stationen an den Ästen des Truncus coeliacus (A. gastrica sinistra, A. hepatica communis, Truncus, A. lienalis proximal).</li>
      <li>Vagusäste: Bei der Gastrektomie werden sie mit durchtrennt; die Magenentleerung ist danach nicht mehr wichtig, weil kein Magen mehr da ist bzw. der Restmagen über eine Roux-Y-Schlinge entleert wird.</li>
    </ul>`,
    entstehung:`<p>Für den <b>intestinalen Typ</b> gilt die Correa-Kaskade:</p>
      <ol>
        <li><b>Helicobacter pylori</b> verursacht eine chronische Gastritis.</li>
        <li>Die Entzündung zerstört über Jahre die Drüsen: <b>atrophische Gastritis</b>. Die Säureproduktion sinkt.</li>
        <li>Die Schleimhaut wird durch darmähnliche Schleimhaut ersetzt: <b>intestinale Metaplasie</b>.</li>
        <li>Es entstehen Zellatypien: <b>Dysplasie</b>.</li>
        <li>Daraus entwickelt sich das <b>Karzinom</b>.</li>
      </ol>
      <p>Deshalb senkt eine Eradikation von H. pylori das Risiko. Der <b>diffuse Typ</b> entsteht anders, oft durch einen Verlust des Zelladhäsionsmoleküls E-Cadherin (z. B. erblich bei CDH1-Mutation). Die Zellen haften nicht mehr aneinander und wandern einzeln in die Wand.</p>
      <p><b>Ausbreitung:</b> Lymphknoten, Leber, <b>Peritoneum</b> (häufig beim diffusen Typ; Krukenberg-Tumor der Ovarien), Virchow-Lymphknoten links supraklavikulär.</p>`,
    klinik:`<ul>
      <li>Frühe Stadien meist ohne Beschwerden.</li>
      <li>Später: Oberbauchbeschwerden, Appetitlosigkeit, Abneigung gegen Fleisch, Gewichtsverlust, Anämie, Schluckstörung (kardianah), Erbrechen (Pylorusstenose), Blutung.</li>
      <li>Fortgeschritten: tastbarer Tumor, Aszites, Virchow-Lymphknoten.</li>
    </ul>`,
    diagnostik:`<ol>
      <li><b>Hochauflösende Endoskopie</b>, gegebenenfalls mit Chromoendoskopie; Biopsien aus allen verdächtigen Läsionen.</li>
      <li>Bei negativer Histologie trotz Verdacht oder Verdacht auf Linitis plastica: erneut mehrere Biopsien aus Rand und Zentrum oder diagnostische endoskopische Resektion.</li>
      <li><b>Endosonografie</b> zum T- und N-Staging bei kurativer Absicht.</li>
      <li><b>CT</b> Thorax und Abdomen mit intravenösem Kontrastmittel und Magendistension (Wasser oder orales Kontrastmittel). MRT nur, wenn keine CT möglich ist. Kein routinemäßiges PET-CT.</li>
      <li><b>Staging-Laparoskopie mit Spülzytologie</b> vor neoadjuvanter Therapie, besonders bei cT3/cT4 – um eine Peritonealkarzinose nicht zu übersehen.</li>
      <li>Biomarker (MSI, PD-L1, HER2) bei metastasierter oder nicht resektabler Erkrankung, wenn eine Therapie möglich ist.</li>
      <li>Tumorkonferenz.</li>
    </ol>`,
    klassifikation:`<ul><li>TNM/UICC (aktuelle Auflage).</li><li>Laurén (intestinal, diffus, gemischt).</li><li>AEG nach <b>Siewert</b> (I–III), siehe Scores.</li></ul>`,
    therapie:`<p><b>Endoskopisch:</b> En-bloc-Resektion von Dysplasien und Frühkarzinomen, wenn alle vier Kriterien erfüllt sind: höchstens 2 cm, nicht ulzeriert, auf die Mukosa begrenzt, intestinaler Typ bzw. G1/G2. Mit einem erweiterten Kriterium ist eine ESD in einem erfahrenen Zentrum möglich. Zeigt das Resektat mehr als ein erweitertes Kriterium, wird chirurgisch nachreseziert.</p>
      <p><b>Perioperative Chemotherapie:</b></p>
      <ul>
        <li><b>cT3/cT4 und/oder N+:</b> soll erfolgen, präoperativ begonnen und postoperativ fortgesetzt. Standard ist FLOT, wenn keine Gegenanzeigen bestehen.</li>
        <li><b>cT2 N0:</b> kann erfolgen.</li>
        <li><b>AEG cT3, resektables cT4 und/oder N+:</b> perioperative Chemotherapie oder neoadjuvante Radiochemotherapie (mit adjuvanter Immuntherapie bei vitalem Resttumor).</li>
        <li>Bei MSI-high wird eine präoperative Immun(chemo)therapie erwogen.</li>
      </ul>
      <p><b>Operation:</b></p>
      <ul>
        <li><b>Distale subtotale Gastrektomie</b> bei distalen Tumoren, wenn der Sicherheitsabstand erreichbar ist; sonst <b>totale Gastrektomie</b>.</li>
        <li><b>Sicherheitsabstand</b> nach oral (Stadium IB–II): 3 cm beim intestinalen, 5 cm beim diffusen Typ. Sind sie nicht erreichbar: Schnellschnitt des gesamten Randes.</li>
        <li><b>D2-Lymphadenektomie</b>; keine routinemäßige Splenektomie oder Pankreaslinksresektion.</li>
        <li>Laparoskopisch bei Frühkarzinomen onkologisch gleichwertig; bei fortgeschrittenen Tumoren bleibt offen der Standard.</li>
        <li><b>Rekonstruktion:</b> meist Roux-Y; Pouch als Alternative.</li>
        <li><b>AEG II:</b> transthorakale Ösophagektomie (Ivor Lewis) oder transhiatal erweiterte Gastrektomie. <b>AEG III:</b> bevorzugt transhiatal erweiterte Gastrektomie.</li>
      </ul>
      <p><b>R1-Resektion:</b> Nachresektion prüfen; sonst postoperative Radiochemotherapie erwägen.</p>
      <p><b>Palliativ:</b> keine Resektion des Primärtumors bei Patienten ohne Beschwerden und ohne Blutung.</p>`+
      H.unsicher("Chemotherapie-Schemata werden hier nur genannt. Dosierung und Gegenanzeigen nach Fachinformation und Onkologie."),
    komplikationen:`<ul>
      <li><b>Der Krankheit:</b> Blutung, Magenausgangsstenose, Perforation, Peritonealkarzinose mit Aszites.</li>
      <li><b>Der Operation:</b> Insuffizienz der Ösophagojejunostomie oder des Duodenalstumpfs, Pankreasfistel, Abszess, Blutung.</li>
      <li><b>Spätfolgen der Gastrektomie:</b> Dumping-Syndrom, Gewichtsverlust, Vitamin-B12-, Eisen- und Kalziummangel, Reflux in die Speiseröhre.</li>
    </ul>`,
    nachsorge:`<ul>
      <li>Nach endoskopischer Resektion endoskopische Kontrollen (erste nach 3–6 Monaten, dann jährlich); H. pylori suchen und eradizieren.</li>
      <li>Nach Gastrektomie: Ernährungsberatung, kleine häufige Mahlzeiten, Gewicht und Ernährungsstatus kontrollieren.</li>
      <li><b>Vitamin B12</b> nach totaler Gastrektomie lebenslang parenteral ersetzen, weil der Intrinsic Factor fehlt.</li>
    </ul>`+H.unsicher("Die B12-Substitution ist klinischer Standard; im abgerufenen Teil der Leitlinie war dazu keine nummerierte Empfehlung sichtbar."),
    stimmt:
      H.stimmt("Bei Magenkrebs immer die Milz mitnehmen","stimmt nicht","Eine routinemäßige Splenektomie soll vermieden werden. Sie erhöht Komplikationen ohne onkologischen Vorteil, außer bei direkter Infiltration.")+
      H.stimmt("PET-CT gehört zum Staging","stimmt nicht","Beim Magenkarzinom wird ein routinemäßiges PET-CT nicht empfohlen (Grad A).")+
      H.stimmt("Ein Magenkarzinom wird immer zuerst operiert","stimmt nicht","Ab cT3 oder N+ soll zuerst eine perioperative Chemotherapie erfolgen."),
    pruefung:`<ul>
      <li>Erklären Sie die Correa-Kaskade.</li>
      <li>Laurén-Klassifikation und warum der diffuse Typ einen größeren Sicherheitsabstand braucht.</li>
      <li>Was ist eine D2-Lymphadenektomie?</li>
      <li>Wozu dient die Staging-Laparoskopie?</li>
      <li>Was ist das Dumping-Syndrom, früh und spät? (Früh: Flüssigkeitsverschiebung in den Darm durch hyperosmolaren Speisebrei. Spät: reaktive Hypoglykämie durch überschießende Insulinausschüttung.)</li>
      <li>Was ist ein Krukenberg-Tumor, was ein Virchow-Lymphknoten?</li>
    </ul>`,
    leitlinie:
      H.rec("A","Perioperative Chemotherapie bei cT3/cT4 und/oder N+, präoperativ beginnen und postoperativ fortsetzen.","Evidenzlevel 1a")+
      H.rec("A","D2-Lymphadenektomie bei kurativer Operation.","Evidenzlevel 1b")+
      H.rec("A","Sicherheitsabstand (Stadium IB–II): 3 cm intestinal, 5 cm diffus.","")+
      H.rec("A","Endoskopische En-bloc-Resektion von Frühkarzinomen, die alle Standardkriterien erfüllen.","")+
      H.rec("A","Kein routinemäßiges FDG-PET-CT im Staging.","")+
      H.rec("B","Staging-Laparoskopie mit Spülzytologie vor neoadjuvanter Therapie, besonders bei cT3/cT4.","Evidenzlevel 1a")+
      H.recBundle("Weitere Empfehlungen (gebündelt)",[
        "Hochauflösende Endoskopie (A), Biopsien aus allen verdächtigen Läsionen (A); bei negativer Histologie trotz Verdacht erneut biopsieren (A).",
        "Endosonografie bei kurativer Absicht (B); CT mit Magendistension (A); MRT nur, wenn CT nicht möglich (B).",
        "Perioperative Chemotherapie bei cT2 N0 möglich (0).",
        "AEG cT3/cT4/N+: perioperative Chemotherapie oder neoadjuvante Radiochemotherapie (A).",
        "Perioperative zielgerichtete Substanzen und Antikörper nur in Studien (A).",
        "Laparoskopische Gastrektomie bei Frühkarzinom gleichwertig (0).",
        "Mindestens 25 Lymphknoten entfernen, mindestens 16 für pN0 (EK).",
        "MSI, PD-L1, HER2 bei metastasierter oder nicht resektabler Erkrankung bestimmen (A).",
        "Behandlung in zertifizierten oder vergleichbaren Zentren (EK).",
        "AEG II: Ivor Lewis oder transhiatal erweiterte Gastrektomie (EK).",
        "Keine palliative Primärtumorresektion ohne Beschwerden oder Blutung (EK)."
      ])
  },
  sources:[src("magen")],
  links:[["score","siewert"],["score","tnm"],["op","gastrektomie"],["k","oesophagus-ca"],["k","ulkus"]],
  cards:[
    {q:"Magenkarzinom: Ab welchem Stadium soll perioperativ Chemotherapie gegeben werden?",a:"cT3/cT4 und/oder N+ (Grad A); bei cT2 N0 kann sie erfolgen."},
    {q:"Sicherheitsabstand nach oral beim Magenkarzinom?",a:"3 cm beim intestinalen, 5 cm beim diffusen Typ."},
    {q:"Mindestzahl Lymphknoten bei Gastrektomie?",a:"Mindestens 25 entfernen; mindestens 16 für pN0."},
    {q:"Standardkriterien für endoskopische Resektion beim Magenfrühkarzinom?",a:"Höchstens 2 cm, nicht ulzeriert, mukosal, intestinaler Typ bzw. G1/G2."},
    {q:"Warum Vitamin B12 nach Gastrektomie?",a:"Der Intrinsic Factor aus den Belegzellen fehlt; B12 wird nicht mehr aufgenommen."},
    {q:"Correa-Kaskade?",a:"H.-pylori-Gastritis → atrophische Gastritis → intestinale Metaplasie → Dysplasie → Karzinom."}
  ],
  quiz:[
    {q:"Magenkarzinom cT3 cN1 M0. Nächster Schritt nach dem Staging?",o:["Sofortige Gastrektomie","Staging-Laparoskopie, dann perioperative Chemotherapie","Palliative Chemotherapie","Endoskopische Resektion"],c:1,e:"Vor neoadjuvanter Therapie bei cT3/cT4 Staging-Laparoskopie; dann perioperative Chemotherapie (Grad A)."},
    {q:"Welche Lymphadenektomie ist beim kurativen Magenkarzinom Standard?",o:["D0","D1","D2","D3 mit paraaortalen Lymphknoten"],c:2,e:"D2-Lymphadenektomie, Grad A."}
  ]
});

fill("k","oesophagus-ca",{
  syn:["Speiseröhrenkrebs","Barrett-Karzinom","Plattenepithelkarzinom Ösophagus"],
  s:{
    kurz:`<ul>
      <li>Zwei Krankheiten: <b>Plattenepithelkarzinom</b> (Rauchen, Alkohol; eher Mitte/oben) und <b>Adenokarzinom</b> (Reflux, Barrett, Übergewicht; distal).</li>
      <li><b>Staging:</b> Endoskopie mit Biopsien, Endosonografie, CT von Hals, Thorax und Abdomen; PET-CT bei cT2–4/cN+ möglich.</li>
      <li><b>Frühkarzinom (mukosal, ohne Risikokriterien):</b> endoskopisch resezieren.</li>
      <li><b>Adenokarzinom cT3/T4 oder N+:</b> perioperative Chemotherapie oder präoperative Radiochemotherapie, dann Operation.</li>
      <li><b>Plattenepithelkarzinom cT3/T4 oder N+:</b> präoperative Radiochemotherapie, dann Operation; definitive Radiochemotherapie ist eine Alternative.</li>
      <li><b>Operation</b> nur in Zentren mit mindestens 20 komplexen Ösophaguseingriffen pro Jahr; Standard: transthorakale subtotale Ösophagektomie mit Zwei-Feld-Lymphadenektomie, bevorzugt minimalinvasiv oder hybrid.</li>
      <li><b>Fernmetastasen vor der OP:</b> keine Operation.</li>
    </ul>`,
    definition:`<ul>
      <li>Bösartiger Tumor der Speiseröhre, entweder Plattenepithel- oder Adenokarzinom.</li>
      <li>In westlichen Ländern hat das Adenokarzinom zugenommen und ist heute häufiger als früher.</li>
    </ul>`,
    anatomie:`<ul>
      <li>Die Speiseröhre hat <b>keine Serosa</b>. Tumoren können deshalb früh in Nachbarstrukturen einwachsen (Trachea, Bronchien, Aorta, Perikard).</li>
      <li>Das Lymphsystem in der Submukosa ist dicht und längs gerichtet: Schon frühe Tumoren (ab der Submukosa) haben ein relevantes Risiko für Lymphknotenmetastasen – auch weit entfernt.</li>
      <li>Nachbarn: Trachea und linker Hauptbronchus, Aorta, N. recurrens (Heiserkeit bei Verletzung), Ductus thoracicus (Chylothorax).</li>
    </ul>`,
    entstehung:`<p><b>Adenokarzinom (Barrett-Weg):</b></p>
      <ol>
        <li>Chronischer Reflux schädigt das Plattenepithel der distalen Speiseröhre.</li>
        <li>Das Epithel wird durch widerstandsfähigeres Zylinderepithel mit Becherzellen ersetzt: <b>Barrett-Ösophagus</b> (intestinale Metaplasie).</li>
        <li>Weitere Schäden führen zu niedriggradiger, dann hochgradiger <b>Dysplasie</b>.</li>
        <li>Daraus entsteht das <b>Adenokarzinom</b>.</li>
      </ol>
      <p><b>Plattenepithelkarzinom:</b> Rauchen und Alkohol schädigen das Plattenepithel direkt und verstärken sich gegenseitig. Weitere Faktoren sind heiße Getränke, Achalasie, Laugenverätzung, frühere Bestrahlung.</p>`,
    klinik:`<ul>
      <li><b>Dysphagie</b>, zuerst für feste, dann für flüssige Nahrung – meist erst, wenn das Lumen deutlich eingeengt ist.</li>
      <li>Gewichtsverlust, Schmerzen hinter dem Brustbein, Regurgitation.</li>
      <li>Heiserkeit (N. recurrens), Husten beim Trinken (ösophagotracheale Fistel) als Zeichen fortgeschrittener Tumoren.</li>
    </ul>`,
    diagnostik:`<ol>
      <li><b>Endoskopie</b> mit Biopsien.</li>
      <li><b>Endosonografie</b> bei kurativer Absicht (T- und N-Staging).</li>
      <li><b>CT</b> von Hals, Thorax und Abdomen mit Kontrastmittel. <b>PET-CT</b> ergänzend bei cT2–4/cN+ und kurativer Option.</li>
      <li><b>Bronchoskopie</b>, wenn der Tumor an oder oberhalb der Carina an das Bronchialsystem grenzt.</li>
      <li><b>Diagnostische Laparoskopie</b> beim distalen Adenokarzinom, besonders cT3/cT4, möglich.</li>
      <li><b>Risikoanalyse</b> der Organfunktion vor der Operation; Ernährungsstatus erfassen.</li>
      <li>Tumorkonferenz.</li>
    </ol>
    <p>Eine komplette Remission nach neoadjuvanter Therapie lässt sich mit heutigen Methoden nicht sicher feststellen.</p>`,
    klassifikation:`<ul><li>TNM/UICC; getrennte Stadieneinteilung für Plattenepithel- und Adenokarzinom.</li><li>Tumoren des Übergangs nach Siewert (AEG I–III).</li></ul>`,
    therapie:`<p><b>Endoskopisch:</b> Hochgradige Dysplasie im Barrett und mukosale Karzinome (L0, V0, nicht ulzeriert, G1/G2) sollen endoskopisch kurativ reseziert werden. Ein oberflächliches Submukosa-Adenokarzinom (sm1, unter 500 µm, ohne Risikokriterien) kann eine Alternative zur Operation sein.</p>
      <p><b>Neoadjuvant/perioperativ:</b></p>`+
      H.tbl(["Tumor","Adenokarzinom","Plattenepithelkarzinom"],[
        ["cT2","Präoperative Chemotherapie mit postoperativer Fortsetzung möglich","Präoperative Radiochemotherapie, dann Resektion (EK)"],
        ["cT3/T4 resektabel oder N+","Perioperative Chemotherapie oder präoperative Radiochemotherapie (A)","Präoperative Radiochemotherapie, dann Resektion (A); definitive Radiochemotherapie als Alternative (B)"]
      ],true)+
      `<ul>
        <li>Beim Plattenepithelkarzinom nicht Chemotherapie allein oder Bestrahlung allein.</li>
        <li><b>Adjuvant:</b> Nivolumab für 1 Jahr, wenn nach neoadjuvanter Radiochemotherapie und R0-Resektion Resttumor vorliegt (≥ ypT1 oder ≥ ypN1).</li>
        <li><b>Definitive Radiochemotherapie:</b> bei nicht resektablen Tumoren, funktioneller Inoperabilität oder Ablehnung; beim zervikalen Plattenepithelkarzinom bevorzugt.</li>
      </ul>
      <p><b>Operation:</b></p>
      <ul>
        <li>Nur in Zentren mit mindestens 20 komplexen Ösophagusoperationen pro Jahr.</li>
        <li><b>Distal (inkl. AEG I) und mittleres Drittel:</b> rechts transthorakale subtotale Ösophagektomie.</li>
        <li><b>AEG II:</b> je nach Ausdehnung transhiatal erweiterte Gastrektomie oder transthorakale Ösophagektomie. <b>AEG III:</b> transhiatal erweiterte Gastrektomie.</li>
        <li><b>Zwei-Feld-Lymphadenektomie</b> (abdominal und thorakal).</li>
        <li><b>Rekonstruktion:</b> Magenhochzug mit hoher intrathorakaler Anastomose; nach totaler Ösophagektomie zervikale Anastomose; Koloninterponat, wenn der Magen nicht geeignet ist.</li>
        <li>Minimalinvasiv oder hybrid bevorzugen, wenn keine Gegenanzeige besteht.</li>
        <li><b>Fernmetastasen vor der Operation:</b> keine Operation.</li>
      </ul>
      <p><b>Ernährung:</b> Bei schwerer Mangelernährung vor der Operation ernähren, auch wenn die Operation dafür verschoben werden muss. Nach der Operation innerhalb von 24 Stunden enteral ernähren, wenn möglich.</p>`,
    komplikationen:`<ul>
      <li><b>Der Krankheit:</b> Dysphagie bis zur kompletten Stenose, Aspiration, Fisteln zu den Atemwegen, Blutung.</li>
      <li><b>Der Operation:</b> Anastomoseninsuffizienz, Nekrose des Magenschlauchs, Pneumonie (häufigste Komplikation), Rekurrensparese, Chylothorax, Herzrhythmusstörungen (Vorhofflimmern), später Anastomosenstenose und Reflux.</li>
    </ul>`,
    nachsorge:`<ul>
      <li>Strukturierte Nachsorge, wenn sie Therapieentscheidungen beeinflusst; sonst nach Beschwerden.</li>
      <li>Ernährungsstatus in den ersten 6 Monaten regelmäßig prüfen; Rehabilitation anbieten.</li>
    </ul>`,
    stimmt:
      H.stimmt("Bei Fernmetastasen kann man den Primärtumor trotzdem entfernen","stimmt nicht","Seit Version 4 ist klar: Bei präoperativ nachgewiesenen Fernmetastasen keine Operation. Nur sehr begrenzte Metastasen, die erst während der Operation auffallen, können mitentfernt werden.")+
      H.stimmt("Nach kompletter Remission in der Bildgebung kann man auf die OP verzichten","unsicher","Eine komplette Remission lässt sich nach neoadjuvanter Therapie mit heutigen Methoden nicht sicher feststellen. Organerhalt ist keine Standardstrategie."),
    pruefung:`<ul>
      <li>Unterschiede zwischen Plattenepithel- und Adenokarzinom (Lage, Risikofaktoren, Therapie).</li>
      <li>Warum metastasiert das Ösophaguskarzinom so früh in Lymphknoten?</li>
      <li>Was ist eine Ivor-Lewis-Ösophagektomie?</li>
      <li>Welche Komplikationen sind typisch nach Ösophagektomie?</li>
      <li>Was ist ein Barrett-Ösophagus?</li>
    </ul>`,
    leitlinie:
      H.rec("A","Adenokarzinom cT3/T4 resektabel oder N+: perioperative Chemotherapie oder präoperative Radiochemotherapie.","Empfehlung 8.25, Evidenzlevel 1a")+
      H.rec("A","Plattenepithelkarzinom cT3/T4 oder N+: präoperative Radiochemotherapie, dann Resektion.","Empfehlung 8.28, Evidenzlevel 1a")+
      H.rec("A","Definitive Radiochemotherapie bei nicht resektablen Tumoren, funktioneller Inoperabilität oder Ablehnung der Operation.","Empfehlung 8.33")+
      H.rec("A","Bei schwerer Mangelernährung präoperative Ernährungstherapie, auch wenn die Operation verschoben werden muss.","Empfehlung 8.17")+
      H.rec("B","Adjuvantes Nivolumab für 1 Jahr bei Resttumor nach neoadjuvanter Radiochemotherapie und R0-Resektion.","Empfehlung 8.40")+
      H.rec("EK","Mindestens 20 komplexe Ösophaguseingriffe pro Jahr und Zentrum.","Empfehlung 8.7")+
      H.recBundle("Weitere Empfehlungen (gebündelt)",[
        "Endosonografie bei kurativer Absicht (B); CT Hals/Thorax/Abdomen (B); PET-CT bei cT2–4/cN+ möglich (0); Laparoskopie bei distalem Adenokarzinom cT3/4 möglich (0); Bronchoskopie bei Kontakt zum Bronchialsystem (B).",
        "Mukosales Barrett-Karzinom ohne Risikokriterien: endoskopische Resektion (EK).",
        "Adenokarzinom cT2: präoperative Chemotherapie möglich (0). Plattenepithelkarzinom cT2: präoperative Radiochemotherapie (EK).",
        "Plattenepithelkarzinom: keine alleinige Chemo- oder Strahlentherapie (B/0); keine adjuvante Radio(chemo)therapie nach R0 (B).",
        "Intrathorakales Plattenepithelkarzinom cT3/T4: definitive Radiochemotherapie als Alternative (B); zervikal bevorzugt (EK).",
        "Resektionsausmaß je nach Lage, Zwei-Feld-Lymphadenektomie, Rekonstruktion wie beschrieben, minimalinvasiv/hybrid bevorzugt (alle EK).",
        "Keine Operation bei präoperativ nachgewiesenen Fernmetastasen (EK).",
        "Enterale Ernährung innerhalb von 24 Stunden nach Resektion (EK)."
      ])
  },
  sources:[src("oesophagus")],
  links:[["score","siewert"],["score","tnm"],["op","oesophagektomie"],["k","magen-ca"],["k","gerd"]],
  cards:[
    {q:"Mindestmenge für Ösophaguschirurgie laut S3-Leitlinie?",a:"Mindestens 20 komplexe Ösophaguseingriffe pro Jahr und Zentrum (EK)."},
    {q:"Plattenepithelkarzinom Ösophagus cT3 N1 – Standard?",a:"Präoperative Radiochemotherapie, dann Resektion (A); definitive Radiochemotherapie als Alternative (B)."},
    {q:"Wann adjuvantes Nivolumab beim Ösophaguskarzinom?",a:"Resttumor (≥ ypT1 oder ≥ ypN1) nach neoadjuvanter Radiochemotherapie und R0-Resektion; für 1 Jahr."},
    {q:"Häufigste Komplikation nach Ösophagektomie?",a:"Pneumonie bzw. pulmonale Komplikationen."},
    {q:"Warum metastasiert das Ösophaguskarzinom früh?",a:"Dichtes, längs gerichtetes Lymphsystem in der Submukosa; keine Serosa als Barriere."}
  ],
  quiz:[{q:"Adenokarzinom distaler Ösophagus, Lebermetastase im präoperativen CT gesichert. Operation?",o:["Ja, Ösophagektomie mit Leberresektion","Nein, keine Operation","Ja, nach 2 Zyklen Chemo","Nur transhiatal"],c:1,e:"Seit Version 4: Bei präoperativem Nachweis von Fernmetastasen keine Operation."}]
});

fill("op","gastrektomie",{
  s:{
    indikation:`<ul>
      <li>Magenkarzinom (kurativ, nach perioperativer Chemotherapie je nach Stadium), AEG III.</li>
      <li>Distale Tumoren mit ausreichendem Sicherheitsabstand: distale subtotale Gastrektomie.</li>
      <li>Kontraindikation: Fernmetastasen (Ausnahmen nur in Studien oder Einzelfällen), funktionelle Inoperabilität.</li>
    </ul>`,
    aufklaerung:`<ul>
      <li><b>Schwer:</b> Insuffizienz der Ösophagojejunostomie oder des Duodenalstumpfs, Pankreasfistel, Blutung, Abszess, Milzverletzung, Pneumonie, Tod.</li>
      <li><b>Spätfolgen:</b> Dumping, Gewichtsverlust, Vitamin-B12- und Eisenmangel, Reflux, kleinere Mahlzeiten nötig.</li>
    </ul>`,
    lagerung:`<ul><li>Rückenlage, Oberbauchquerschnitt oder Mittellinie; laparoskopisch bei Frühkarzinom möglich.</li><li>Rahmenhaken (Leberhaken) zur Darstellung des Hiatus.</li></ul>`,
    schritte:`<ol>
      <li>Exploration: Peritoneum, Leber; Spülzytologie, falls nicht schon erfolgt.</li>
      <li>Omentum majus vom Querkolon lösen (Bursa omentalis eröffnen).</li>
      <li>Rechte gastroepiploische Gefäße an der Wurzel und A. gastrica dextra absetzen; Duodenum hinter dem Pylorus durchtrennen, Stumpf sicher verschließen.</li>
      <li><b>D2-Lymphadenektomie</b> entlang A. hepatica communis, Truncus coeliacus, proximaler A. lienalis; <b>A. gastrica sinistra</b> an der Wurzel absetzen.</li>
      <li>Kurze Magengefäße an der Milz durchtrennen (Milz schonen).</li>
      <li>Ösophagus am Hiatus mit Sicherheitsabstand absetzen; Schnellschnitt des Randes, wenn der Abstand knapp ist.</li>
      <li><b>Rekonstruktion</b> nach Roux-Y: End-zu-Seit-Ösophagojejunostomie, Fußpunktanastomose etwa 40–60 cm tiefer.</li>
    </ol>`+H.unsicher("Die Länge der Roux-Schlinge ist hausabhängig; die Angabe ist ein häufiger Richtwert, keine Leitlinienzahl."),
    kritisch:`<ul>
      <li><b>Duodenalstumpf:</b> Insuffizienz mit galliger Peritonitis.</li>
      <li><b>Pankreas</b> bei der Lymphadenektomie an Truncus und A. lienalis: Pankreasfistel.</li>
      <li><b>Milz</b> (Kapselriss).</li>
      <li><b>A. hepatica</b> (Varianten, z. B. linke Leberarterie aus der A. gastrica sinistra).</li>
      <li><b>Ösophagojejunostomie</b> spannungsfrei und gut durchblutet.</li>
    </ul>`,
    komplikationen:`<ul>
      <li><b>Anastomoseninsuffizienz:</b> endoskopisch (Stent, Vakuumtherapie), Drainage, selten Re-Operation.</li>
      <li><b>Duodenalstumpfinsuffizienz:</b> Drainage, Re-Operation.</li>
      <li><b>Pankreasfistel:</b> Drainage, meist konservativ.</li>
    </ul>`,
    nachbehandlung:`<ul><li>Früh enteral ernähren; Ernährungsberatung.</li><li>Lebenslang Vitamin B12 parenteral nach totaler Gastrektomie; Eisen und Kalzium kontrollieren.</li><li>Postoperative Fortsetzung der Chemotherapie nach Tumorkonferenz.</li></ul>`,
    pruefung:`<ul><li>Welche Lymphknotenstationen gehören zur D2-Lymphadenektomie?</li><li>Warum Roux-Y?</li><li>Früh- und Spätdumping erklären.</li></ul>`
  },
  sources:[src("magen")],
  links:[["k","magen-ca"],["score","siewert"]],
  cards:[{q:"Warum Rekonstruktion nach Roux-Y nach Gastrektomie?",a:"Verhindert galligen Reflux in die Speiseröhre, weil die Galle erst unterhalb der Ösophagojejunostomie zufließt."}]
});

fill("op","oesophagektomie",{
  syn:["Ivor-Lewis","Ösophagusresektion"],
  s:{
    indikation:`<ul>
      <li>Ösophaguskarzinom des distalen und mittleren Drittels (inkl. AEG I), teils AEG II, nach Stadium mit neoadjuvanter Therapie.</li>
      <li>Nur in Zentren mit mindestens 20 komplexen Eingriffen pro Jahr.</li>
      <li>Kontraindikation: präoperativ nachgewiesene Fernmetastasen, funktionelle Inoperabilität.</li>
    </ul>`,
    aufklaerung:`<ul>
      <li><b>Schwer:</b> Anastomoseninsuffizienz, Nekrose des Magenschlauchs, Pneumonie und Lungenversagen, Rekurrensparese, Chylothorax, Blutung, Herzrhythmusstörungen, Tod.</li>
      <li><b>Spät:</b> Anastomosenstenose (Bougierung), Reflux, Dumping, Gewichtsverlust, veränderte Essgewohnheiten.</li>
    </ul>`,
    lagerung:`<ul><li><b>Ivor Lewis:</b> zuerst abdominell in Rückenlage, dann rechts thorakal in Linksseitenlage (bzw. Bauchlage bei minimalinvasiv).</li><li>Doppellumentubus für die Ein-Lungen-Ventilation.</li></ul>`,
    schritte:`<ol>
      <li><b>Abdominell:</b> Magen mobilisieren unter Erhalt der <b>A. gastroepiploica dextra</b> (Versorgung des Magenschlauchs), A. gastrica sinistra an der Wurzel absetzen, abdominelle Lymphadenektomie; oft Pyloroplastik oder -dehnung nach Hausstandard; Ernährungszugang (z. B. Feinnadelkatheterjejunostomie) je nach Zentrum.</li>
      <li><b>Magenschlauch</b> entlang der großen Kurvatur bilden.</li>
      <li><b>Thorakal rechts:</b> Ösophagus mit periösophagealem Gewebe und thorakalen Lymphknoten resezieren; V. azygos absetzen; Ductus thoracicus darstellen bzw. versorgen.</li>
      <li>Magenschlauch hochziehen, <b>hohe intrathorakale Anastomose</b>.</li>
      <li>Thoraxdrainage.</li>
    </ol>`,
    kritisch:`<ul>
      <li><b>A. gastroepiploica dextra:</b> einzige Versorgung des Magenschlauchs.</li>
      <li><b>Ductus thoracicus:</b> Chylothorax.</li>
      <li><b>N. recurrens</b> (besonders links am Aortenbogen): Heiserkeit, Aspiration.</li>
      <li><b>Trachea und linker Hauptbronchus</b>, Aorta, Perikard.</li>
    </ul>`,
    komplikationen:`<ul>
      <li><b>Anastomoseninsuffizienz:</b> endoskopische Vakuumtherapie oder Stent, Drainage; bei Magenschlauchnekrose Re-Operation mit Ausleitung.</li>
      <li><b>Chylothorax:</b> fettfreie Ernährung bzw. parenterale Ernährung, bei hohem Verlust Ligatur oder Embolisation.</li>
      <li><b>Pneumonie:</b> Physiotherapie, frühe Mobilisation, Antibiotika.</li>
    </ul>`,
    nachbehandlung:`<ul><li>Intensivüberwachung, frühe enterale Ernährung innerhalb von 24 Stunden, Atemtherapie.</li><li>Oberkörperhochlagerung wegen Reflux; Ernährungsstatus in den ersten 6 Monaten kontrollieren.</li></ul>`,
    pruefung:`<ul><li>Welche Arterie versorgt den Magenhochzug?</li><li>Ivor Lewis vs. McKeown?</li><li>Wie erkennen und behandeln Sie einen Chylothorax?</li></ul>`
  },
  sources:[src("oesophagus")],
  links:[["k","oesophagus-ca"],["score","siewert"]],
  cards:[
    {q:"Welche Arterie versorgt den Magenschlauch nach Ösophagektomie?",a:"A. gastroepiploica dextra."},
    {q:"Ivor Lewis vs. McKeown?",a:"Ivor Lewis: abdominell + rechts thorakal, intrathorakale Anastomose. McKeown: zusätzlich zervikal, Anastomose am Hals."}
  ]
});

fill("score","siewert",{
  title:"Siewert-Klassifikation (AEG)",
  s:{
    kurz:`<p>Teilt die <b>Adenokarzinome des ösophagogastralen Übergangs</b> (AEG) nach der Lage des Tumorzentrums zur Kardia (Z-Linie) ein. Die Einteilung bestimmt den operativen Zugang.</p>`,
    tabelle:H.tbl(["Typ","Lage des Tumorzentrums","Operation (S3)"],[
      ["AEG I","1–5 cm oberhalb der Kardia (distaler Ösophagus, oft Barrett)","Rechts transthorakale subtotale Ösophagektomie"],
      ["AEG II","1 cm oberhalb bis 2 cm unterhalb der Kardia (echtes Kardiakarzinom)","Transhiatal erweiterte Gastrektomie oder transthorakale Ösophagektomie (Ivor Lewis), je nach Ausdehnung"],
      ["AEG III","2–5 cm unterhalb der Kardia (subkardial)","Transhiatal erweiterte Gastrektomie"]
    ],true),
    pruefung:`<p>Typische Frage: Tumorzentrum 3 cm unterhalb der Z-Linie. Typ und Operation? <b>AEG III</b>, transhiatal erweiterte Gastrektomie.</p>`
  },
  sources:[src("oesophagus"), src("magen"),
    {t:"Studie: Siewert JR, Stein HJ. Classification of adenocarcinoma of the oesophagogastric junction. Br J Surg 1998;85:1457–1459",u:"https://pubmed.ncbi.nlm.nih.gov/9823902/"}],
  links:[["k","oesophagus-ca"],["k","magen-ca"],["op","oesophagektomie"],["op","gastrektomie"]],
  cards:[{q:"Siewert AEG II – Lage?",a:"Tumorzentrum 1 cm oberhalb bis 2 cm unterhalb der Kardia."},{q:"Siewert AEG I – Operation?",a:"Rechts transthorakale subtotale Ösophagektomie."}],
  quiz:[{q:"AEG III: bevorzugte Operation?",o:["Ivor-Lewis-Ösophagektomie","Transhiatal erweiterte Gastrektomie","Distale subtotale Gastrektomie","Endoskopische Resektion"],c:1,e:"AEG III wird bevorzugt durch eine transhiatal erweiterte Gastrektomie behandelt."}]
});
