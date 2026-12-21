// Onkologie-Block Teil 3: Pankreaskarzinom, Whipple, HCC, Lebermetastasen, Child-Pugh, MELD
fill("k","pankreas-ca",{
  syn:["PDAC","Pankreaskopfkarzinom","Bauchspeicheldrüsenkrebs"],
  s:{
    kurz:`<ul>
      <li><b>Bildgebung:</b> Mehrzeilen-CT (zweiphasig, dünne Schichten) und Endosonografie für Ausdehnung und Resektabilität; Leber-MRT mit Diffusion. CA 19-9 bestimmen.</li>
      <li><b>Potentiell resektabler, verdächtiger Tumor:</b> primär resezieren; eine Biopsie vorher nur, wenn sie das Vorgehen ändert.</li>
      <li><b>Resektabel:</b> direkt operieren, dann <b>adjuvant mFOLFIRINOX</b> (fitte Patienten) für 6 Monate.</li>
      <li><b>Borderline resektabel:</b> zuerst Chemotherapie oder Radiochemotherapie. <b>Lokal fortgeschritten:</b> zuerst Chemotherapie; bei mindestens stabilem Befund Exploration im erfahrenen Zentrum.</li>
      <li><b>Fernmetastasen:</b> keine Resektion.</li>
      <li>Stent vor der OP nur bei Cholangitis. Operation in Zentren mit mindestens 20 Pankreasresektionen pro Jahr.</li>
    </ul>`,
    definition:`<ul>
      <li>Meist <b>duktales Adenokarzinom</b> (PDAC), etwa zwei Drittel im Pankreaskopf.</li>
      <li>Eine der Krebsarten mit der schlechtesten Prognose, weil die Diagnose oft spät gestellt wird und der Tumor früh streut.</li>
      <li><b>Risikofaktoren:</b> Rauchen, Übergewicht, Diabetes mellitus, chronische Pankreatitis, familiäre Belastung und Keimbahnvarianten (z. B. BRCA), Alkohol.</li>
      <li>Kein Screening bei Menschen ohne erhöhtes Risiko; Überwachung für Hochrisikogruppen.</li>
    </ul>`,
    anatomie:`<ul>
      <li>Der Pankreaskopf liegt in der C-Schlinge des Duodenums; durch ihn läuft der <b>distale Ductus choledochus</b>.</li>
      <li>Hinter dem Pankreashals laufen <b>V. mesenterica superior</b> und <b>Pfortader</b>; links davon die <b>A. mesenterica superior</b> (AMS). Darüber der Truncus coeliacus mit A. hepatica communis.</li>
      <li>Ob ein Tumor resektabel ist, hängt vor allem vom Kontakt zu diesen Gefäßen ab.</li>
      <li>Häufige Gefäßvariante: rechte Leberarterie aus der AMS – sie läuft hinter dem Pankreaskopf und ist beim Whipple gefährdet.</li>
    </ul>`,
    entstehung:`<ol>
      <li>Aus Vorstufen im Gangepithel (PanIN, seltener IPMN oder MCN) entsteht über mehrere Mutationen das Karzinom. Fast immer ist <b>KRAS</b> mutiert, später kommen CDKN2A, TP53 und SMAD4 hinzu.</li>
      <li>Der Tumor bildet viel festes Bindegewebe (Desmoplasie). Das macht ihn hart, schlecht durchblutet und schlecht erreichbar für Medikamente.</li>
      <li>Er wächst früh entlang der <b>Nerven</b> (Perineuralscheideninfiltration) – daher Rückenschmerzen – und an die großen Gefäße.</li>
      <li><b>Kopfkarzinom:</b> Es drückt auf den Gallengang: schmerzloser Ikterus, Courvoisier-Zeichen. Es kann den Pankreasgang verlegen: exokrine Insuffizienz, neuer Diabetes.</li>
      <li>Streuung in Lymphknoten, Leber und Peritoneum oft schon bei Diagnose.</li>
    </ol>`,
    klinik:`<ul>
      <li><b>Schmerzloser Ikterus</b> mit dunklem Urin, hellem Stuhl und Juckreiz (Kopfkarzinom).</li>
      <li>Oberbauch- und Rückenschmerz, Gewichtsverlust, Appetitlosigkeit.</li>
      <li>Neu aufgetretener Diabetes im höheren Alter, Fettstühle.</li>
      <li>Thrombosen (Trousseau-Syndrom).</li>
      <li>Schwanzkarzinome werden oft spät erkannt, weil der Ikterus fehlt.</li>
    </ul>`,
    diagnostik:`<ol>
      <li><b>CA 19-9</b> bei Raumforderung bestimmen (Ausgangswert; bei Cholestase falsch hoch).</li>
      <li><b>Mehrzeilen-CT</b> und <b>Endosonografie</b> für Ausdehnung und Resektabilität; bei resektablem Befund zweiphasige Dünnschicht-CT und anschließend Leber-MRT mit Diffusion. CT Thorax und Abdomen/Becken für Fernmetastasen; PET-CT als Alternative.</li>
      <li>Keine ERCP, MRCP oder Skelettszintigrafie zum Staging.</li>
      <li><b>Diagnostische Laparoskopie</b> bei großem Tumor, Aszites oder CA 19-9 über 500 U/ml ohne Cholestase.</li>
      <li><b>Histologie:</b> vor einer palliativen Therapie zwingend; vor einer Resektion nicht nötig, wenn sie das Vorgehen nicht ändert.</li>
      <li><b>Resektabilität</b> nach NCCN-Kriterien im Kontrastmittel-CT einordnen: resektabel, borderline, lokal fortgeschritten, metastasiert. Positive Lymphknoten oder CA 19-9 über 500 U/ml machen einen Tumor biologisch borderline.</li>
      <li>Wer als nicht resektabel gilt: Zweitmeinung in einem Zentrum mit hohem Volumen.</li>
    </ol>`,
    klassifikation:`<p>TNM/UICC und die <b>Resektabilität</b>:</p>`+
      H.tbl(["Kategorie","Kurz"],[
        ["Resektabel","Kein Kontakt zu AMS, Truncus, A. hepatica communis; Vene ohne oder mit geringem Kontakt"],
        ["Borderline resektabel","Venenkontakt, der rekonstruierbar ist; begrenzter Arterienkontakt; oder biologisch (N+, CA 19-9 über 500)"],
        ["Lokal fortgeschritten","Umschließung von AMS oder Truncus über 180°, nicht rekonstruierbare Vene"],
        ["Metastasiert","Fernmetastasen"]
      ],true)+H.unsicher("Die genauen anatomischen Grenzwerte folgen den NCCN-Kriterien; hier nur vereinfacht dargestellt."),
    therapie:`<p><b>Operation:</b></p>
      <ul>
        <li><b>Kopf:</b> partielle Duodenopankreatektomie, klassisch (Whipple) oder pyloruserhaltend (PPPD) – beide gleichwertig.</li>
        <li><b>Schwanz:</b> Pankreaslinksresektion; <b>Korpus:</b> subtotale Linksresektion oder totale Pankreatektomie.</li>
        <li><b>Standardisierte Lymphadenektomie</b>, keine erweiterte; mindestens 12 Lymphknoten.</li>
        <li><b>Pfortader</b> bis 180° infiltriert: Resektion mit Rekonstruktion möglich. Keine primäre Resektion bei AMS- oder Truncus-Infiltration über 180°, bei Aortenbefall oder Kontakt der A. hepatica communis zu Truncus oder A. hepatica propria.</li>
        <li>Infiltration von Magen, Duodenum, Kolon oder Nebenniere ist kein Ausschluss, wenn R0 erreichbar ist.</li>
        <li>Linksresektion ohne Gefäßbeteiligung laparoskopisch oder robotisch möglich.</li>
        <li>Alter allein ist kein Grund gegen die Resektion; ECOG ≥ 2 ist eine relative Kontraindikation.</li>
        <li>Perioperative Antibiotikaprophylaxe immer; keine Routine-Somatostatinprophylaxe.</li>
        <li>Metastasen, die erst intraoperativ auffallen: keine Resektion.</li>
      </ul>
      <p><b>Neoadjuvant:</b> resektabel – außerhalb von Studien nicht; borderline – Chemotherapie oder Radiochemotherapie; lokal fortgeschritten – Chemotherapie (FOLFIRINOX oder Gemcitabin/nab-Paclitaxel). Danach bei mindestens stabilem Befund Exploration.</p>
      <p><b>Adjuvant:</b> nach Resektion im Stadium I–III. Bei ECOG 0–1 mFOLFIRINOX, sonst Gemcitabin (± Capecitabin); Beginn möglichst innerhalb von 12 Wochen, Dauer 6 Monate. Keine adjuvante Radiochemotherapie außerhalb von Studien.</p>`+
      H.unsicher("Schemata nur benannt; Dosierung und Gegenanzeigen nach Fachinformation und Onkologie."),
    komplikationen:`<ul>
      <li><b>Der Krankheit:</b> Cholestase und Cholangitis, Magenausgangsstenose, Schmerzen, Thrombosen, Kachexie.</li>
      <li><b>Der Operation:</b> Pankreasfistel, verzögerte Magenentleerung, Nachblutung (oft nach Fistel – „Sentinel Bleeding“ als Warnzeichen), Galleleck, Abszess, exokrine und endokrine Insuffizienz.</li>
    </ul>`,
    nachsorge:`<ul>
      <li>Pankreasenzyme bei exokriner Insuffizienz; Blutzucker kontrollieren.</li>
      <li>Ernährungstherapie vor und nach der Resektion; Rehabilitation anbieten.</li>
      <li>Strukturierte Nachbetreuung anbieten; ein festes Nachsorgeprogramm mit Bildgebung wird nicht generell empfohlen.</li>
    </ul>`,
    stimmt:
      H.stimmt("Vor jeder Pankreasresektion braucht man eine Histologie","stimmt nicht","Ein potentiell resektabler, karzinomverdächtiger Tumor soll primär reseziert werden. Eine Biopsie ist nur nötig, wenn sie das Vorgehen ändert.")+
      H.stimmt("Bei Ikterus vor der OP immer einen Stent","stimmt nicht","Ein präoperativer Gallengangsstent nur bei Cholangitis oder wenn die Operation nicht bald erfolgen kann. Stents erhöhen Infektionen.")+
      H.stimmt("Pylorus erhalten ist besser","gleichwertig","Klassischer Whipple und PPPD sind bei Komplikationen, Sterblichkeit und Langzeitergebnis gleichwertig."),
    pruefung:`<ul>
      <li>Was ist das Courvoisier-Zeichen?</li>
      <li>Resektabel, borderline, lokal fortgeschritten – Kriterien und Therapie.</li>
      <li>Welche Anastomosen gibt es beim Whipple?</li>
      <li>Wie wird eine Pankreasfistel definiert und behandelt?</li>
      <li>Welche adjuvante Therapie bei fittem Patienten?</li>
    </ul>`,
    leitlinie:
      H.rec("A","Mehrzeilen-CT und Endosonografie bevorzugt für Ausdehnung und Resektabilität.","Empfehlung 5.12")+
      H.rec("A","Keine primäre Resektion bei Fernmetastasen.","Empfehlung 6.16")+
      H.rec("A","Standardisierte Lymphadenektomie, keine erweiterte.","Empfehlung 6.28")+
      H.rec("A","Adjuvante Chemotherapie nach R0-Resektion im Stadium I–III; bei ECOG 0–1 mFOLFIRINOX.","Empfehlungen 7.1 und 7.5")+
      H.rec("A","Lokal fortgeschritten: zuerst Chemotherapie; Bestrahlung nur in Studien.","Empfehlung 7.14")+
      H.rec("B","Potentiell resektabler, verdächtiger Tumor: primär resezieren.","Empfehlung 5.8")+
      H.rec("B","Präoperativer Gallengangsstent nur bei Cholangitis.","Empfehlung 6.4")+
      H.rec("B","Borderline resektabel: präoperative Chemotherapie oder Radiochemotherapie. Resektabel: keine neoadjuvante Therapie außerhalb von Studien.","Empfehlungen 7.12 und 7.13")+
      H.rec("ST","Klassischer Whipple und pyloruserhaltende Resektion sind gleichwertig.","Statement 6.25")+
      H.recBundle("Weitere Empfehlungen (gebündelt)",[
        "CA 19-9 bei Raumforderung (C). Diagnostische Laparoskopie bei großem Tumor, Aszites oder CA 19-9 über 500 ohne Cholestase (B). Staging-Laparoskopie sonst optional (D).",
        "Keine ERCP, MRCP oder Skelettszintigrafie zum Staging (EK). PET-CT als Alternative zum Metastasenausschluss (B).",
        "Mindestens 20 Pankreasresektionen pro Jahr und Zentrum (B).",
        "Alter allein kein Ausschluss (B); ECOG ≥ 2 relative Kontraindikation (B).",
        "N+ oder CA 19-9 über 500: biologisch borderline (B). Nicht resektabel: Zweitmeinung im Zentrum (EK).",
        "Pfortader bis 180° mit Rekonstruktion resezierbar; Arterie über 180° keine primäre Resektion (B).",
        "Antibiotikaprophylaxe immer (B); keine Routine-Somatostatinprophylaxe (C).",
        "Mindestens 12 Lymphknoten (EK); Verhältnis positiver zu entfernten Lymphknoten angeben (A); CRM-Konzept (EK).",
        "Laparoskopische oder robotische Linksresektion ohne Gefäßbefall möglich (B).",
        "Adjuvant bei ECOG über 1–2 Gemcitabin ± Capecitabin (B); Beginn innerhalb 12 Wochen (B); 6 Monate (EK); keine adjuvante Radiochemotherapie (B).",
        "Enzymersatz bei exokriner Insuffizienz (A); individuelle Ernährungstherapie (A)."
      ])
  },
  sources:[src("pankreas")],
  links:[["op","whipple"],["score","tnm"],["k","ipmn"],["k","pankreatitis-chron"]],
  cards:[
    {q:"Pankreaskarzinom: Wann präoperativ einen Gallengangsstent?",a:"Nur bei Cholangitis (B); erwägen, wenn die OP nicht bald möglich ist."},
    {q:"Adjuvante Therapie nach Pankreasresektion bei ECOG 0–1?",a:"mFOLFIRINOX für 6 Monate, Beginn möglichst innerhalb von 12 Wochen."},
    {q:"Whipple vs. PPPD?",a:"Gleichwertig bei Komplikationen, Sterblichkeit und Langzeitergebnis."},
    {q:"Mindestmenge Pankreaschirurgie laut S3?",a:"Mindestens 20 Pankreasresektionen pro Jahr und Zentrum."},
    {q:"Was macht ein Pankreaskarzinom biologisch borderline?",a:"Positive Lymphknoten (Biopsie/PET-CT) oder CA 19-9 über 500 U/ml."},
    {q:"Lymphadenektomie beim Pankreaskarzinom?",a:"Standardisiert, nicht erweitert; mindestens 12 Lymphknoten."}
  ],
  quiz:[
    {q:"Pankreaskopftumor, AMS zu 270° umschlossen, keine Metastasen. Vorgehen?",o:["Sofortiger Whipple","Primär Chemotherapie (lokal fortgeschritten)","Adjuvante Chemo nach Bypass","Totale Pankreatektomie"],c:1,e:"Arterienumschließung über 180° = lokal fortgeschritten: keine primäre Resektion, zuerst Chemotherapie."},
    {q:"Bei der Exploration finden sich kleine Lebermetastasen, die im CT nicht sichtbar waren. Vorgehen?",o:["Whipple mit Metastasenresektion","Keine Resektion","Nur Metastasen entfernen","Whipple ohne Metastasen"],c:1,e:"Intraoperativ entdeckte Metastasen: keine primäre Resektion (B)."}
  ]
});

fill("op","whipple",{
  s:{
    indikation:`<ul>
      <li>Karzinome von Pankreaskopf, distalem Gallengang, Papille und Duodenum; ausgewählte zystische und neuroendokrine Tumoren; selten chronische Pankreatitis.</li>
      <li>Nur in Zentren mit mindestens 20 Pankreasresektionen pro Jahr.</li>
      <li>Kontraindikation beim Karzinom: Fernmetastasen, Arterienumschließung über 180°, nicht rekonstruierbare Vene.</li>
    </ul>`,
    aufklaerung:`<ul>
      <li><b>Schwer:</b> Pankreasfistel, Nachblutung (auch spät, lebensbedrohlich), Insuffizienz der Gallen- oder Magen-/Duodenalanastomose, Abszess, verzögerte Magenentleerung, Re-Operation, Tod.</li>
      <li><b>Spät:</b> Diabetes, Verdauungsstörung mit Enzymersatz, Gewichtsverlust, Cholangitis.</li>
      <li>Möglicherweise Gefäßresektion, Erweiterung zur totalen Pankreatektomie (dann sicherer Diabetes).</li>
    </ul>`,
    lagerung:`<ul><li>Rückenlage, Oberbauchquerschnitt oder Mittellinie; Rahmenhaken.</li></ul>`,
    schritte:`<ol>
      <li><b>Exploration</b>: Leber, Peritoneum, Wurzel des Mesenteriums.</li>
      <li><b>Kocher-Manöver</b>: Duodenum und Pankreaskopf von hinten mobilisieren; Beziehung zur V. cava und AMS prüfen.</li>
      <li>Ligamentum hepatoduodenale präparieren, Lymphknoten entfernen, A. gastroduodenalis absetzen (vorher Probeklemmen: Leberarterie pulsiert weiter?).</li>
      <li>Cholezystektomie, Gallengang oberhalb des Tumors durchtrennen.</li>
      <li>Magen (klassisch) bzw. Duodenum hinter dem Pylorus (PPPD) absetzen.</li>
      <li>Pankreas über der Pfortader <b>tunnelieren</b> und am Hals durchtrennen; Schnellschnitt des Randes.</li>
      <li>Erste Jejunumschlinge absetzen, Pankreaskopf rechts von der AMS ablösen (Mesopankreas / Lamina retroportalis).</li>
      <li><b>Rekonstruktion</b> mit einer Jejunumschlinge: Pankreatikojejunostomie (oder Pankreatikogastrostomie), Hepatikojejunostomie, Gastro- bzw. Duodenojejunostomie.</li>
      <li>Drainagen nach Hausstandard.</li>
    </ol>`,
    kritisch:`<ul>
      <li><b>Pfortader und V. mesenterica superior</b> hinter dem Pankreashals.</li>
      <li><b>A. mesenterica superior</b> links der Vene; rechte Leberarterie aus der AMS (Variante) hinter dem Kopf.</li>
      <li><b>A. hepatica</b>: Vor dem Absetzen der A. gastroduodenalis prüfen, ob die Leber weiter durchblutet ist (Truncusstenose!).</li>
      <li><b>Pankreasanastomose</b> (weiches Gewebe, enger Gang = hohes Fistelrisiko).</li>
    </ul>`,
    komplikationen:`<ul>
      <li><b>Pankreasfistel</b> (Amylase im Drain erhöht, nach ISGPS eingeteilt): Drainage, Antibiotika, interventionell; selten Re-Operation.</li>
      <li><b>Nachblutung</b>: Ein kleines Warnbluten kann einer großen Arrosionsblutung (z. B. am GDA-Stumpf) vorausgehen – sofort CT-Angiografie und interventionelle Radiologie.</li>
      <li><b>Verzögerte Magenentleerung</b>: Sonde, Prokinetika, Geduld.</li>
    </ul>`,
    nachbehandlung:`<ul><li>Intensiv- oder IMC-Überwachung, Drainamylase, früher Kostaufbau nach Verträglichkeit.</li><li>Enzymersatz, Blutzucker; adjuvante Chemotherapie innerhalb von 12 Wochen.</li></ul>`,
    pruefung:`<ul><li>Welche Anastomosen hat ein Whipple?</li><li>Was ist ein Kocher-Manöver?</li><li>Was bedeutet Sentinel Bleeding?</li><li>Warum vor dem Absetzen der A. gastroduodenalis probeklemmen?</li></ul>`
  },
  sources:[src("pankreas")],
  links:[["k","pankreas-ca"]],
  cards:[
    {q:"Drei Anastomosen beim Whipple?",a:"Pankreatiko-, Hepatiko- und Gastro- bzw. Duodenojejunostomie."},
    {q:"Sentinel Bleeding nach Whipple?",a:"Kleine Warnblutung vor einer großen Arrosionsblutung – sofort CT-Angio und Intervention."}
  ]
});

fill("k","hcc",{
  s:{
    kurz:`<ul>
      <li>Entsteht meist auf dem Boden einer <b>Leberzirrhose</b>. Deshalb bei Zirrhose (Child-Pugh A/B) <b>alle 6 Monate Sonografie</b>.</li>
      <li><b>Diagnose bei Zirrhose</b> oft ohne Biopsie: typische Kontrastmitteldynamik (arterielle Hypervaskularisation, Auswaschen) im MRT oder in der Kontrastmittelsonografie.</li>
      <li>Jeden Patienten in der <b>Tumorkonferenz</b> besprechen; kurable Patienten in einem Transplantationszentrum vorstellen.</li>
      <li><b>Kurativ:</b> Resektion, Ablation (bis 3 cm gleichwertig), Transplantation (Milan-Kriterien).</li>
      <li><b>Intermediär:</b> TACE. <b>Fortgeschritten:</b> Systemtherapie (Atezolizumab/Bevacizumab oder Durvalumab/Tremelimumab) bei Child-Pugh A.</li>
    </ul>`,
    definition:`<p>Das hepatozelluläre Karzinom ist der häufigste primäre bösartige Lebertumor. Wichtigste Ursachen sind Zirrhose jeder Ursache, chronische Hepatitis B (auch ohne Zirrhose), Hepatitis C, Alkohol und die Fettleber (MASLD).</p>`,
    anatomie:`<ul>
      <li>Die Leber wird in <b>8 Segmente</b> nach Couinaud eingeteilt; jedes hat eine eigene Versorgung aus Pfortader, Leberarterie und Gallengang. Darauf beruhen anatomische Resektionen.</li>
      <li>Gesunde Leber bekommt ihr Blut zu etwa drei Vierteln über die Pfortader. Das HCC wird dagegen fast nur <b>arteriell</b> versorgt. Daraus ergeben sich die Kontrastmitteldynamik und die TACE.</li>
    </ul>`,
    entstehung:`<ol>
      <li>Chronische Leberschädigung führt zu ständigem Zelluntergang und Regeneration.</li>
      <li>Die Leber vernarbt (<b>Zirrhose</b>); in den Regeneratknoten teilen sich Zellen dauerhaft, Mutationen sammeln sich an.</li>
      <li>Aus dysplastischen Knoten entsteht das HCC. Dabei bildet der Tumor neue Arterien und verliert die Pfortaderversorgung.</li>
      <li>Im Kontrastmittel-MRT leuchtet er deshalb in der <b>arteriellen Phase</b> auf und wird in der portalvenösen Phase dunkler als die Leber (<b>Washout</b>).</li>
    </ol>`,
    klinik:`<ul><li>Früh meist ohne Beschwerden; deshalb Überwachung.</li><li>Später: Verschlechterung einer bekannten Zirrhose (Aszites, Ikterus, Enzephalopathie), Oberbauchschmerz, Gewichtsverlust, Tumorruptur mit Blutung.</li></ul>`,
    diagnostik:`<ol>
      <li><b>Überwachung:</b> Sonografie alle 6 Monate bei Zirrhose Child-Pugh A und B; AFP kann ergänzen.</li>
      <li><b>Diagnose bei Zirrhose:</b> typische Dynamik im Kontrastmittel-MRT oder CEUS; dynamisches MRT für die lokale Ausdehnung. Dreiphasen-CT oder CEUS, wenn MRT unklar oder nicht möglich.</li>
      <li>Herde unter 1 cm: Kontrolle nach 3 Monaten. Herde ab 1 cm mit untypischem Verhalten: zweite Bildgebung bzw. Biopsie.</li>
      <li><b>Biopsie</b> in der nicht zirrhotischen Leber und bei unklarem Befund.</li>
      <li><b>Staging:</b> Kontrastmittel-CT von Thorax und Abdomen.</li>
      <li>Leberfunktion (Child-Pugh, MELD), portale Hypertension und Allgemeinzustand bestimmen die Therapie.</li>
    </ol>`,
    klassifikation:`<p>Therapieleitend ist die <b>BCLC-Einteilung</b> (Tumorlast, Leberfunktion, Allgemeinzustand). Für die Transplantation gelten die <b>Milan-Kriterien</b>: ein Herd bis 5 cm oder bis zu drei Herde bis je 3 cm, keine Gefäßinvasion, keine extrahepatische Ausbreitung.</p>`,
    therapie:`<ul>
      <li><b>Resektion:</b> in der nicht zirrhotischen Leber, wenn R0 möglich. In der Zirrhose bei einzelnem Herd und ausreichender Leberfunktion (besonders über 3 cm); bei mehreren Herden innerhalb Milan möglich. Minimalinvasiv bevorzugt bei späteren Transplantationskandidaten.</li>
      <li><b>Ablation</b> (Radiofrequenz oder Mikrowelle): bis 3 cm gleichwertig zur Resektion; bei ungünstiger Lage oder eingeschränkter Leberfunktion primär. 3–5 cm: TACE vor Ablation.</li>
      <li><b>Transplantation:</b> nicht resektables HCC innerhalb Milan (BCLC A) evaluieren; Bridging mit Ablation, Resektion, TACE oder TARE. Keine Transplantation bei extrahepatischer Ausbreitung, makrovaskulärer Invasion oder AFP über 1000 ng/ml ohne Vorbehandlung.</li>
      <li><b>TACE:</b> im intermediären Stadium bei erhaltener Leberfunktion; TARE als Alternative.</li>
      <li><b>Systemtherapie:</b> Child-Pugh A, BCLC B/C: Atezolizumab/Bevacizumab oder Durvalumab/Tremelimumab; Alternativen Durvalumab, Lenvatinib, Sorafenib. Child-Pugh C: keine Systemtherapie.</li>
    </ul>`,
    komplikationen:`<p>Leberversagen (auch nach Resektion bei zu kleiner Restleber), Tumorruptur, Pfortaderthrombose, Rezidiv (häufig, weil die Zirrhose bleibt).</p>`,
    nachsorge:`<ul><li>Nach Ablation oder TACE: Bildgebung nach 4–12 Wochen, im 1. Jahr alle 3 Monate, im 2. Jahr alle 3–6 Monate, dann wieder Sonografie alle 6 Monate.</li><li>Nach Resektion regelmäßige Kontrollen; ohne Zirrhose über 5 Jahre.</li></ul>`,
    stimmt:H.stimmt("Ohne Biopsie keine HCC-Diagnose","stimmt in der Zirrhose nicht","Bei Zirrhose reicht die typische Kontrastmitteldynamik. Biopsiert wird in der gesunden Leber, bei untypischem Befund oder vor palliativer Systemtherapie.")+
      H.stimmt("Kleine HCC immer resezieren","nicht unbedingt","Bis 3 cm sind Resektion und Ablation gleichwertig; die Wahl hängt von Lage und Leberfunktion ab."),
    pruefung:`<ul><li>Warum leuchtet ein HCC arteriell auf und wäscht dann aus?</li><li>Milan-Kriterien nennen.</li><li>Wann Resektion, wann Ablation, wann Transplantation?</li><li>Was ist Child-Pugh, was MELD?</li></ul>`,
    leitlinie:
      H.rec("A","Überwachung bei Zirrhose Child-Pugh A und B; Sonografie alle 6 Monate.","Empfehlungen 3.11 und 3.13")+
      H.rec("A","Diagnose in der Zirrhose über typische Kontrastmitteldynamik im MRT oder CEUS.","Empfehlung 3.22")+
      H.rec("A","BCLC A innerhalb Milan: Bridging, wenn die Leberfunktion es erlaubt (Ablation, Resektion, TACE, TARE).","Empfehlungen 3.38 und 3.39")+
      H.rec("A","Primäre Thermoablation bei HCC unter 3 cm in ungünstiger Lage oder bei eingeschränkter Leberfunktion.","Empfehlung 3.51")+
      H.rec("A","TACE im intermediären Stadium ohne kurative Option.","Empfehlung 3.54")+
      H.rec("A","Erstlinie Child-Pugh A, BCLC B/C: Atezolizumab/Bevacizumab oder Durvalumab/Tremelimumab.","Empfehlung 3.67")+
      H.recBundle("Weitere Empfehlungen (gebündelt)",[
        "AFP kann ergänzen (0). Herde unter 1 cm: Kontrolle nach 3 Monaten (B).",
        "Tumorkonferenz vor Therapie (EK); kurable Patienten im Transplantationszentrum vorstellen (EK).",
        "Resektion in nicht zirrhotischer Leber bei möglicher R0 (EK); einzelner Herd in Zirrhose bei funktioneller Resektabilität (EK).",
        "Keine Transplantation bei extrahepatischer Ausbreitung oder Makroinvasion (EK) oder AFP über 1000 ohne Vorbehandlung (EK).",
        "Außerhalb Milan, aber innerhalb UCSF: Transplantation möglich, besonders nach Downstaging (0).",
        "Resektion und Ablation bis 3 cm gleichwertig (EK); 3–5 cm TACE vor Ablation (A).",
        "Child-Pugh B (bis 8 Punkte): Sorafenib oder Lenvatinib erwägen (0); Child-Pugh C: keine Systemtherapie (B)."
      ])
  },
  sources:[src("hcc")],
  links:[["score","childpugh"],["score","meld"],["k","lebermeta"]],
  cards:[
    {q:"HCC-Überwachung bei Zirrhose?",a:"Sonografie alle 6 Monate bei Child-Pugh A und B (A); AFP kann ergänzen."},
    {q:"Milan-Kriterien?",a:"Ein Herd bis 5 cm oder bis 3 Herde bis je 3 cm; keine Gefäßinvasion, keine extrahepatische Ausbreitung."},
    {q:"HCC bis 3 cm: Resektion oder Ablation?",a:"Gleichwertig (EK); Ablation primär bei ungünstiger Lage oder eingeschränkter Leberfunktion (A)."},
    {q:"Warum wirkt die TACE beim HCC?",a:"Das HCC ist fast nur arteriell versorgt; die Leber selbst vor allem über die Pfortader."}
  ],
  quiz:[{q:"Zirrhose, 2,5-cm-Herd mit arterieller Hypervaskularisation und Washout im MRT. Biopsie nötig?",o:["Ja, immer","Nein, die Dynamik ist beweisend","Nur bei AFP über 400","Nur vor Transplantation"],c:1,e:"In der Zirrhose genügt die typische Kontrastmitteldynamik für die Diagnose."}]
});

fill("k","lebermeta",{
  syn:["kolorektale Lebermetastasen","CRLM"],
  s:{
    kurz:`<ul>
      <li>Am häufigsten vom <b>kolorektalen Karzinom</b>.</li>
      <li>Wenn möglich <b>Resektion mit kurativer Absicht</b>; lokal ablative Verfahren sind für resektable und nicht resektable Herde möglich.</li>
      <li>Jeden Fall vor der Therapie in der Tumorkonferenz besprechen.</li>
      <li>Grenzen sind weniger die Zahl der Herde als die <b>verbleibende Leber</b>: genug Volumen, Durchblutung und Galleabfluss.</li>
    </ul>`,
    definition:`<p>Absiedlungen anderer Tumoren in der Leber. Die Leber filtert das Blut aus dem Darm über die Pfortader; deshalb ist sie der häufigste Ort für Metastasen gastrointestinaler Tumoren.</p>`,
    entstehung:`<p>Tumorzellen gelangen über die Pfortader in die Lebersinusoide, bleiben dort hängen und wachsen zu Herden heran. Beim KRK liegen etwa bei einem Viertel bis der Hälfte der Patienten im Verlauf Lebermetastasen vor.</p>`+H.unsicher("Die Häufigkeitsangabe ist eine grobe Spanne aus der Literatur."),
    diagnostik:`<ol><li>Kontrastmittel-CT; bei unklarem Befund Kontrastmittelsonografie oder Leber-MRT (leberspezifisches Kontrastmittel).</li><li>Ausschluss weiterer Metastasen; RAS/BRAF/MSI für die Systemtherapie.</li><li>Volumetrie der Restleber vor großen Resektionen.</li></ol>`,
    therapie:`<ul>
      <li><b>Resektion</b> mit kurativer Absicht, parenchymsparend, wenn möglich.</li>
      <li><b>Ablation</b> als Ergänzung oder Alternative bei kleinen oder ungünstig gelegenen Herden.</li>
      <li>Primär nicht resektabel: Systemtherapie zur Verkleinerung (Konversion), dann erneute Beurteilung.</li>
      <li>Zu kleine Restleber: Pfortaderembolisation oder zweizeitige Verfahren, um die Restleber wachsen zu lassen.</li>
      <li>Nach kurativer Metastasentherapie: CT Thorax/Abdomen im 1. Jahr alle 3 Monate, dann halbjährlich bis Jahr 5.</li>
    </ul>`+H.unsicher("Details zu Konversionstherapie, Pfortaderembolisation und zweizeitigen Verfahren stehen in der Langfassung der KRK-Leitlinie und werden hier nur benannt."),
    pruefung:`<ul><li>Was begrenzt eine Leberresektion?</li><li>Was ist eine Pfortaderembolisation, und wozu dient sie?</li></ul>`
  },
  sources:[src("krk"), src("krkDAE")],
  links:[["k","crc"],["k","hcc"],["score","childpugh"]],
  cards:[{q:"Wozu dient eine Pfortaderembolisation vor Leberresektion?",a:"Die künftige Restleber soll wachsen, damit nach der Resektion genug Leber bleibt."}]
});

fill("score","childpugh",{
  title:"Child-Pugh-Score",
  s:{
    kurz:`<p>Schätzt die <b>Leberfunktion bei Zirrhose</b>. Wichtig für Operationsrisiko, HCC-Therapie und Prognose.</p>`,
    tabelle:H.tbl(["Kriterium","1 Punkt","2 Punkte","3 Punkte"],[
      ["Bilirubin (mg/dl)","unter 2","2–3","über 3"],["Albumin (g/dl)","über 3,5","2,8–3,5","unter 2,8"],
      ["INR","unter 1,7","1,7–2,3","über 2,3"],["Aszites","keiner","leicht","mittel bis schwer"],["Enzephalopathie","keine","Grad I–II","Grad III–IV"]
    ],true)+`<p>A: 5–6 Punkte, B: 7–9 Punkte, C: 10–15 Punkte.</p>`,
    pruefung:`<p>HCC und Child-Pugh C: Systemtherapie? <b>Nein</b> (Empfehlungsgrad B).</p>`
  },
  calc:{items:[
    {id:"b",label:"Bilirubin",type:"select",opts:[["unter 2 mg/dl",1],["2–3 mg/dl",2],["über 3 mg/dl",3]]},
    {id:"a",label:"Albumin",type:"select",opts:[["über 3,5 g/dl",1],["2,8–3,5 g/dl",2],["unter 2,8 g/dl",3]]},
    {id:"i",label:"INR",type:"select",opts:[["unter 1,7",1],["1,7–2,3",2],["über 2,3",3]]},
    {id:"s",label:"Aszites",type:"select",opts:[["keiner",1],["leicht",2],["mittel bis schwer",3]]},
    {id:"e",label:"Hepatische Enzephalopathie",type:"select",opts:[["keine",1],["Grad I–II",2],["Grad III–IV",3]]}
  ],
  interpret:p=>p<=6?"Child-Pugh A – kompensierte Zirrhose":p<=9?"Child-Pugh B – deutlich eingeschränkte Funktion":"Child-Pugh C – dekompensierte Zirrhose"},
  sources:[{t:"Studie: Pugh RN et al. Transection of the oesophagus for bleeding oesophageal varices. Br J Surg 1973;60:646–649",u:"https://pubmed.ncbi.nlm.nih.gov/4541913/"}, src("hcc")],
  links:[["score","meld"],["k","hcc"]],
  cards:[{q:"Child-Pugh: fünf Kriterien?",a:"Bilirubin, Albumin, INR, Aszites, Enzephalopathie."},{q:"Child-Pugh B – Punkte?",a:"7–9."}]
});

fill("score","meld",{
  title:"MELD-Score",
  s:{
    kurz:`<p>Der <b>Model for End-stage Liver Disease</b>-Score schätzt die Sterblichkeit bei fortgeschrittener Lebererkrankung aus Bilirubin, INR und Kreatinin. Er bestimmt die Reihenfolge auf der Warteliste für Lebertransplantationen und das Risiko von Operationen bei Zirrhose.</p>`,
    erklaerung:`<p>Formel (klassischer MELD): 3,78 × ln(Bilirubin mg/dl) + 11,2 × ln(INR) + 9,57 × ln(Kreatinin mg/dl) + 6,43. Werte unter 1 werden als 1 gerechnet; Kreatinin höchstens 4, ebenso bei Dialyse mindestens zweimal in der letzten Woche. Ergebnis gerundet, Spanne 6–40.</p>`+
      H.unsicher("Für die Organzuteilung wird heute teils der MELD-Na oder MELD 3.0 verwendet. Der Rechner zeigt den klassischen MELD; die Sterblichkeitsangaben sind grobe Richtwerte aus Studien.")
  },
  calc:{items:[
    {id:"bil",label:"Bilirubin (mg/dl)",type:"number"},
    {id:"inr",label:"INR",type:"number"},
    {id:"crea",label:"Kreatinin (mg/dl)",type:"number"},
    {id:"dial",label:"Dialyse mindestens 2× in der letzten Woche",type:"select",opts:[["nein","0"],["ja","1"]]}
  ],
  compute:(v)=>{
    if(!(v.bil>0&&v.inr>0&&v.crea>0)) return null;
    const f=x=>Math.max(1,x); let c=v.dial==="1"?4:Math.min(4,f(v.crea));
    const m=3.78*Math.log(f(v.bil))+11.2*Math.log(f(v.inr))+9.57*Math.log(c)+6.43;
    return Math.max(6,Math.min(40,Math.round(m)));
  },
  show:r=>r===null?"Werte eingeben":"MELD "+r,
  interpret:r=>r===null?"Bilirubin, INR und Kreatinin eintragen.":"Etwa 3-Monats-Sterblichkeit (Richtwert): "+(r<10?"um 2 %":r<20?"um 6 %":r<30?"um 20 %":r<40?"um 50 %":"über 70 %")},
  sources:[
    {t:"Studie: Kamath PS et al. A model to predict survival in patients with end-stage liver disease. Hepatology 2001;33:464–470",u:"https://pubmed.ncbi.nlm.nih.gov/11172350/"},
    {t:"Studie: Wiesner R et al. Model for end-stage liver disease (MELD) and allocation of donor livers. Gastroenterology 2003;124:91–96",u:"https://pubmed.ncbi.nlm.nih.gov/12512033/"}],
  links:[["score","childpugh"],["k","hcc"]],
  cards:[{q:"MELD – drei Laborwerte?",a:"Bilirubin, INR, Kreatinin."}]
});
