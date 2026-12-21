// Onkologie-Block Teil 1: Kolorektales Karzinom, Hemikolektomie rechts/links, TME, TNM
const KRK_SRC = [src("krk"), src("krkDAE")];

fill("k","crc",{
  s:{
    kurz:`<ul>
      <li><b>Staging:</b> vollständige Koloskopie, CT von Thorax und Abdomen mit Becken, CEA. Beim Rektum zusätzlich <b>starre Rektoskopie</b> und <b>MRT des Beckens</b>.</li>
      <li><b>Jeder Patient</b> wird in der <b>Tumorkonferenz</b> besprochen; Rektumkarzinom und Stadium IV vor Beginn der Therapie.</li>
      <li>Alle Tumoren auf <b>dMMR/MSI</b> testen.</li>
      <li><b>Kolon:</b> Resektion mit kompletter mesokolischer Exzision (CME), bevorzugt laparoskopisch. Adjuvante Chemotherapie im Stadium III.</li>
      <li><b>Rektum:</b> Je nach Stadium und MRT direkt operieren (TME/PME) oder zuerst neoadjuvant behandeln; Organerhalt ist eine neue Option.</li>
      <li><b>Lebermetastasen</b> wenn möglich mit kurativer Absicht resezieren.</li>
    </ul>`,
    definition:`<ul>
      <li>Kolorektale Karzinome sind fast immer <b>Adenokarzinome</b>. Sie gehören zu den häufigsten Krebserkrankungen in Deutschland.</li>
      <li><b>Rektumkarzinom:</b> Tumorunterrand bis 16 cm ab der Anokutanlinie, gemessen mit dem starren Rektoskop. Drittel: oberes 12–16 cm, mittleres 6 bis unter 12 cm, unteres unter 6 cm.</li>
      <li><b>Risikofaktoren:</b> Alter, familiäre Belastung, erbliche Syndrome (Lynch-Syndrom, familiäre adenomatöse Polyposis), chronisch-entzündliche Darmerkrankungen, Übergewicht, Rauchen, viel rotes und verarbeitetes Fleisch.</li>
    </ul>`,
    anatomie:`<ul>
      <li><b>Rechtes Kolon</b> (Zäkum bis rechte Flexur): A. ileocolica und A. colica dextra aus der A. mesenterica superior (AMS).</li>
      <li><b>Querkolon:</b> A. colica media aus der AMS.</li>
      <li><b>Linkes Kolon und Sigma:</b> A. colica sinistra und Aa. sigmoideae aus der A. mesenterica inferior (AMI).</li>
      <li><b>Rektum:</b> A. rectalis superior (aus AMI), media und inferior (aus der A. iliaca interna bzw. A. pudenda).</li>
      <li>Die <b>Lymphknoten folgen den Arterien</b> zentral. Deshalb wird das Gefäß bei der Tumoroperation an seinem Ursprung abgesetzt.</li>
      <li><b>Mesorektum:</b> Fettgewebe mit Lymphknoten um das Rektum, umhüllt von der mesorektalen Faszie. Die TME entfernt es als geschlossenes Paket.</li>
      <li>Nerven im Becken (Plexus hypogastricus, Nn. splanchnici pelvici) steuern Blase und Sexualfunktion und liegen direkt an der mesorektalen Faszie.</li>
    </ul>`,
    entstehung:`<p><b>Adenom-Karzinom-Sequenz</b> – der häufigste Weg:</p>
      <ol>
        <li>In einer Darmzelle fällt das Tumorsuppressorgen <b>APC</b> aus. Die Zelle teilt sich ungebremst: ein kleines <b>Adenom</b> entsteht.</li>
        <li>Weitere Mutationen (z. B. <b>KRAS</b>) lassen das Adenom wachsen; es wird dysplastischer.</li>
        <li>Fällt <b>p53</b> aus, verliert die Zelle die Kontrolle über DNA-Schäden: <b>Karzinom</b>.</li>
        <li>Das dauert meist viele Jahre. Darauf beruht die Vorsorge-Koloskopie: Adenome werden entfernt, bevor sie entarten.</li>
      </ol>
      <p><b>Mikrosatelliteninstabilität (MSI):</b> Fallen die Reparaturgene für Basenfehlpaarungen aus (dMMR, z. B. beim Lynch-Syndrom), sammeln sich sehr viele Mutationen. Diese Tumoren haben viele fremde Eiweiße und sprechen deshalb gut auf Immuntherapie an.</p>
      <p><b>Ausbreitung:</b> durch die Darmwand ins Umgebungsgewebe, über die Lymphbahnen entlang der Arterien, über die Pfortader in die <b>Leber</b> (häufigster Ort der Fernmetastasen), seltener in Lunge und Peritoneum. Tief sitzende Rektumkarzinome können über die Iliakalvenen direkt in die Lunge streuen.</p>`,
    klinik:`<ul>
      <li>Lange keine Beschwerden. Deshalb ist die Vorsorge so wichtig.</li>
      <li>Blut im Stuhl, Änderung der Stuhlgewohnheiten, Blutarmut (besonders bei rechtsseitigen Tumoren), Gewichtsverlust.</li>
      <li>Linksseitige Tumoren eher Stenose bis Ileus, rechtsseitige eher Anämie.</li>
      <li>Rektum: Blut, Schleim, Tenesmen, „falscher Freund“ (Wind mit Stuhlabgang).</li>
    </ul>`,
    diagnostik:`<ol>
      <li><b>Rektale Untersuchung</b> und <b>vollständige Koloskopie</b> mit Biopsie. Ist sie wegen Stenose nicht komplett möglich, das restliche Kolon vor oder bis 6 Monate nach der Operation abklären.</li>
      <li><b>CT Thorax und Abdomen</b> einschließlich Becken. Leber unklar: Kontrastmittelsonografie oder MRT.</li>
      <li><b>CEA</b> als Ausgangswert.</li>
      <li><b>Rektum zusätzlich:</b> starre Rektoskopie (Höhe), <b>MRT Becken</b> (cT, cN, Abstand zur mesorektalen Faszie, seitliche Lymphknoten, Einbruch in Venen = EMVI); bei frühen Tumoren Endosonografie.</li>
      <li><b>Molekular:</b> dMMR/MSI bei allen; RAS und BRAF vor systemischer Therapie im metastasierten Stadium.</li>
      <li><b>Tumorkonferenz.</b></li>
    </ol>`,
    klassifikation:`<p>Einteilung nach <b>TNM</b> und <b>UICC-Stadien</b>, siehe Scores. Beim Rektum ist zusätzlich die Höhe (Drittel) und der MRT-Befund zur mesorektalen Faszie entscheidend.</p>`,
    therapie:`<p><b>Kolonkarzinom:</b></p>
      <ul>
        <li><b>Operation:</b> Resektion des tumortragenden Abschnitts mit <b>kompletter mesokolischer Exzision</b> (CME): Mesokolon in seiner Hülle, zentrale Gefäßabsetzung, ausreichend Lymphknoten. Laparoskopie bevorzugen, robotisch gilt als gleichwertig.</li>
        <li>Je nach Lage: Hemikolektomie rechts, erweiterte Hemikolektomie, Transversumresektion, Hemikolektomie links, Sigmaresektion.</li>
        <li><b>Adjuvant im Stadium III:</b> bei niedrigem Risiko (T1–3 N1) CAPOX für 3 Monate; bei hohem Risiko (T4 oder N2) FOLFOX 6 Monate oder CAPOX 3 Monate.</li>
        <li><b>Stadium II:</b> keine adjuvante Chemotherapie bei dMMR/MSI-H.</li>
        <li>Bei lokal fortgeschrittenem pMMR-Kolonkarzinom kann eine neoadjuvante Chemotherapie erfolgen.</li>
        <li>Frühe Karzinome (pT1) nach endoskopischer Abtragung: Nachresektion je nach Risikomerkmalen.</li>
      </ul>
      <p><b>Rektumkarzinom (UICC I–III):</b></p>
      <ul>
        <li>Optionen je nach Stadium, Höhe und MRT: alleinige Operation (lokale Exzision bei frühen Tumoren, partielle oder totale mesorektale Exzision), neoadjuvante Kurzzeitbestrahlung, Radiochemotherapie, neoadjuvante Chemotherapie oder <b>totale neoadjuvante Therapie</b> (TNT).</li>
        <li><b>Organerhalt</b> nach kompletter klinischer Remission (Watch &amp; Wait) ist neu in der Leitlinie; nur mit engmaschiger Nachsorge.</li>
        <li><b>dMMR/MSI-H</b> mit kompletter klinischer Remission: Immun-Checkpoint-Inhibitor über 6 Monate ohne Operation möglich (Expertenkonsens).</li>
        <li><b>Operation:</b> mittleres und unteres Drittel mit <b>TME</b>; oberes Drittel mit partieller mesorektaler Exzision (PME). Tiefe Anastomosen meist mit vorübergehendem Ileostoma. Ist der Schließmuskel nicht zu erhalten: abdominoperineale Rektumexstirpation.</li>
      </ul>
      <p><b>Stadium IV:</b> Lebermetastasen wenn möglich kurativ resezieren; lokal ablative Verfahren sind möglich. Den asymptomatischen Primärtumor bei nicht resektablen Metastasen zu entfernen, ist überholt.</p>`+
      H.unsicher("Chemotherapie-Schemata sind hier nur benannt. Dosierung, Kontraindikationen und Anpassungen richten sich nach der Fachinformation und der Onkologie."),
    komplikationen:`<ul>
      <li><b>Der Krankheit:</b> Ileus, Perforation, Blutung, Fisteln, Metastasen.</li>
      <li><b>Der Operation:</b> Anastomoseninsuffizienz (beim tiefen Rektum am häufigsten), Blutung, Wundinfektion, Harnleiterverletzung, Störung von Blase und Sexualfunktion, LARS (Low Anterior Resection Syndrome: häufiger, dringlicher Stuhldrang nach tiefer Resektion).</li>
    </ul>`,
    nachsorge:`<ul>
      <li><b>Stadium I–III:</b> Anamnese und Untersuchung im 1. und 2. Jahr halbjährlich, dann jährlich bis Jahr 5.</li>
      <li><b>Koloskopie:</b> nach 6 Monaten, falls vor der OP nicht vollständig; dann nach 12 und 60 Monaten.</li>
      <li><b>Sonografie Abdomen</b> jährlich; CT nach 12 Monaten oder Sonografie, individuell.</li>
      <li><b>CEA</b> nur nachkontrollieren, wenn es vor der Therapie erhöht war.</li>
      <li>Nach kurativer Metastasentherapie engere CT-Kontrollen.</li>
    </ul>`,
    stimmt:
      H.stimmt("Der Primärtumor muss immer raus, auch bei nicht resektablen Metastasen","stimmt nicht","Bei asymptomatischem Primärtumor und nicht resektablen Metastasen ist die Resektion überholt (Empfehlungsgrad A). Er wird operiert, wenn er Beschwerden macht (Blutung, Stenose).")+
      H.stimmt("Jedes Rektumkarzinom wird vorbestrahlt","stimmt nicht","Je nach Stadium, Höhe und MRT-Befund ist auch eine alleinige Operation möglich. Die Entscheidung trifft die Tumorkonferenz.")+
      H.stimmt("CEA ist ein Screeningtest","stimmt nicht","CEA dient als Ausgangswert und zur Nachsorge, wenn es vorher erhöht war. Für Diagnose oder Vorsorge taugt es nicht.")+
      H.stimmt("Rektum ist alles bis 12 cm","nur international","In Deutschland zählt bis 16 cm ab der Anokutanlinie (starres Rektoskop), aufgeteilt in drei Drittel."),
    pruefung:`<p><b>Typische Fallen:</b></p>
      <ul>
        <li>Höhe des Rektumkarzinoms mit dem flexiblen Endoskop statt starr bestimmt.</li>
        <li>MSI-Testung vergessen.</li>
        <li>Zu wenige Lymphknoten im Präparat.</li>
      </ul>
      <p><b>Typische Fragen:</b></p>
      <ul>
        <li>Erklären Sie die Adenom-Karzinom-Sequenz.</li>
        <li>Was ist eine CME, was eine TME, und warum verbessern sie die Prognose?</li>
        <li>Wie unterscheiden Sie Kolon- und Rektumkarzinom, und warum ist das wichtig?</li>
        <li>Was bedeutet eine Infiltration der mesorektalen Faszie im MRT?</li>
        <li>Was sind die Amsterdam- bzw. Bethesda-Kriterien? (Hinweise auf ein Lynch-Syndrom.)</li>
      </ul>`,
    leitlinie:`<p>Die Leitlinie Version 3.0 (2025) ist sehr umfangreich. Hier die für die Chirurgie wichtigsten Aussagen; Grade sind angegeben, wo sie in der Zusammenfassung genannt sind.</p>`+
      H.rec("A","Resektion eines asymptomatischen Primärtumors bei nicht resektablem Stadium IV ist überholt.","Evidenzlevel 1b")+
      H.rec("EK","Alle kolorektalen Karzinome bei Diagnose auf dMMR/MSI-H testen.","")+
      H.rec("EK","dMMR/MSI-H-Rektumkarzinom mit kompletter klinischer Remission: Immun-Checkpoint-Inhibitor für 6 Monate ohne Operation möglich.","")+
      H.rec("0","Lokal fortgeschrittenes pMMR/MSS-Kolonkarzinom: neoadjuvante Chemotherapie (FOLFOX/CAPOX) möglich.","Evidenzlevel 2")+
      H.recBundle("Weitere Aussagen (Grad in der Zusammenfassung nicht angegeben)",[
        "Alle Patienten in der Tumorkonferenz vorstellen; Rektum, Stadium IV, Rezidiv und Metastasen vor Therapiebeginn.",
        "Komplette mesokolische Exzision; Laparoskopie bevorzugen, robotisch gleichwertig.",
        "Stadium III: niedriges Risiko CAPOX 3 Monate; hohes Risiko FOLFOX 6 oder CAPOX 3 Monate.",
        "Stadium II mit dMMR/MSI-H: keine adjuvante Chemotherapie.",
        "Rektum UICC I–III: alleinige OP, Kurzzeitbestrahlung, Radiochemotherapie, neoadjuvante Chemotherapie oder TNT; Organerhalt als Option.",
        "MRT-Befund mit cT, cN, mesorektaler Faszie, seitlichen Lymphknoten, EMVI.",
        "Lebermetastasen: Resektion mit kurativer Absicht, ablative Verfahren möglich.",
        "Nachsorge Stadium I–III wie oben; CEA nur bei erhöhtem Ausgangswert."
      ])+
      H.unsicher("Die Aussagen stammen aus der offiziellen Kurzfassung im Ärzteblatt. Für Einzelheiten und alle Empfehlungsgrade bitte die Langfassung beim Leitlinienprogramm Onkologie nutzen.")
  },
  sources:KRK_SRC,
  links:[["score","tnm"],["op","hemikolektomie-re"],["op","hemikolektomie-li"],["op","sigmaresektion"],["op","tme"],["op","stoma"],["k","lebermeta"],["notfall","ileus"]],
  cards:[
    {q:"Bis wie viel cm ab Anokutanlinie zählt ein Tumor in Deutschland als Rektumkarzinom?",a:"Bis 16 cm, gemessen mit dem starren Rektoskop. Oberes Drittel 12–16, mittleres 6 bis unter 12, unteres unter 6 cm."},
    {q:"Adjuvante Therapie Kolonkarzinom Stadium III, niedriges Risiko (T1–3 N1)?",a:"CAPOX für 3 Monate."},
    {q:"Kolonkarzinom Stadium II mit MSI-H – adjuvante Chemo?",a:"Nein."},
    {q:"Welche Tumoren werden auf dMMR/MSI getestet?",a:"Alle kolorektalen Karzinome bei Diagnose."},
    {q:"Häufigster Ort der Fernmetastasen beim KRK und warum?",a:"Leber – venöser Abfluss über die Pfortader."},
    {q:"Was ist LARS?",a:"Low Anterior Resection Syndrome: häufiger, dringlicher Stuhldrang, Inkontinenz nach tiefer Rektumresektion."}
  ],
  quiz:[
    {q:"Welche Untersuchung bestimmt beim Rektumkarzinom das Verhältnis zur mesorektalen Faszie?",o:["CT Abdomen","MRT Becken","Koloskopie","PET-CT"],c:1,e:"Das MRT des Beckens zeigt cT, cN, die mesorektale Faszie, seitliche Lymphknoten und EMVI."},
    {q:"Asymptomatischer Sigmatumor, multiple nicht resektable Lebermetastasen. Primärtumor resezieren?",o:["Ja, immer","Nein, das ist überholt","Nur nach Chemo","Nur laparoskopisch"],c:1,e:"Empfehlungsgrad A: Die Resektion des asymptomatischen Primärtumors im nicht resektablen Stadium IV ist überholt."}
  ]
});

fill("op","hemikolektomie-re",{
  s:{
    indikation:`<ul>
      <li>Karzinom von Zäkum, Colon ascendens und rechter Flexur; erweitert bei Tumoren im rechten Querkolon.</li>
      <li>Auch bei Neoplasien der Appendix mit Indikation zur Nachresektion, großen nicht endoskopisch abtragbaren Polypen, Morbus Crohn (dann ohne onkologische Radikalität).</li>
    </ul>`,
    aufklaerung:`<ul>
      <li><b>Typisch:</b> Wundinfektion, Darmatonie, Blutung, Durchfälle in der ersten Zeit.</li>
      <li><b>Schwer:</b> Anastomoseninsuffizienz mit Re-Operation und eventuell Stoma, Verletzung von Duodenum, rechtem Harnleiter, AMS-Ästen oder Pankreaskopf, Narbenhernie, Thrombose und Embolie.</li>
    </ul>`,
    lagerung:`<ul>
      <li>Rückenlage, eventuell Beinspreizlage. Bei Laparoskopie Kippung nach links und Kopftieflage für den Zugang zur Ileozäkalregion.</li>
      <li>Trokarlage hausabhängig, meist in der linken Bauchseite und am Nabel.</li>
    </ul>`,
    schritte:`<ol>
      <li>Exploration: Leber, Peritoneum, Tumor.</li>
      <li><b>Zentrale Gefäßabsetzung</b> an der AMS: A./V. ileocolica, gegebenenfalls A. colica dextra; bei erweiterter Resektion der rechte Ast der A. colica media.</li>
      <li><b>CME:</b> Mesokolon in der Schicht vor der Gerota-Faszie und dem Duodenum vom Retroperitoneum lösen, ohne die Mesokolonhülle zu verletzen.</li>
      <li>Mobilisation von Zäkum, Colon ascendens und rechter Flexur; Omentum abtrennen.</li>
      <li>Absetzen von terminalem Ileum und Querkolon.</li>
      <li><b>Ileotransversostomie</b> (Hand- oder Klammernaht, intra- oder extrakorporal).</li>
      <li>Präparat bergen, Mesolücke nach Hausstandard versorgen.</li>
    </ol>`,
    kritisch:`<ul>
      <li><b>Duodenum</b> und <b>Pankreaskopf</b> unter dem Mesokolon.</li>
      <li><b>V. mesenterica superior</b> und <b>Henle-Truncus</b> (gastrokolischer Venenstamm): starke Blutung bei Zug.</li>
      <li><b>Rechter Harnleiter</b> und Gonadengefäße retroperitoneal.</li>
    </ul>`,
    komplikationen:`<ul>
      <li><b>Anastomoseninsuffizienz:</b> Peritonitis, Re-Operation, eventuell Auflösung mit Ileostoma.</li>
      <li><b>Chylöser Aszites</b> nach zentraler Lymphknotenentfernung: meist konservativ.</li>
      <li><b>Darmatonie:</b> ERAS-Maßnahmen, Elektrolyte, Opioide sparen.</li>
    </ul>`,
    nachbehandlung:`<ul><li>ERAS: früher Kostaufbau, Mobilisation, keine Routine-Drainage oder -Magensonde.</li><li>Histologie mit Lymphknotenzahl, Tumorkonferenz zur Adjuvanz.</li></ul>`,
    pruefung:`<ul><li>Welche Gefäße setzen Sie bei der Hemikolektomie rechts ab?</li><li>Was ist der Henle-Truncus?</li><li>Was bedeutet CME?</li></ul>`
  },
  sources:KRK_SRC,
  links:[["k","crc"],["op","hemikolektomie-li"],["periop","eras"]],
  cards:[{q:"Hemikolektomie rechts: zentral abzusetzende Gefäße?",a:"A./V. ileocolica, ggf. A. colica dextra; erweitert zusätzlich rechter Ast der A. colica media."}]
});

fill("op","hemikolektomie-li",{
  s:{
    indikation:`<ul><li>Karzinom von linker Flexur und Colon descendens; Sigmakarzinom meist als (onkologische) Sigmaresektion mit zentraler Absetzung der AMI.</li></ul>`,
    aufklaerung:`<ul>
      <li><b>Typisch:</b> Wundinfektion, Darmatonie, Blutung.</li>
      <li><b>Schwer:</b> Anastomoseninsuffizienz mit Re-Operation und Stoma, Verletzung des linken Harnleiters, der Milz (Splenektomie), des Pankreasschwanzes, Störung von Blase und Sexualfunktion durch Nervenschaden an der AMI-Wurzel.</li>
    </ul>`,
    lagerung:`<ul><li>Beinspreizlage, Kippung nach rechts; Kopfhoch für die Flexur, Kopftief für das Becken.</li></ul>`,
    schritte:`<ol>
      <li>Exploration.</li>
      <li><b>Zentrale Absetzung</b> der A. mesenterica inferior bzw. der A. colica sinistra je nach Tumorlage; V. mesenterica inferior am Pankreasunterrand.</li>
      <li>Mesokolon medial-to-lateral in der Schicht vor der Gerota-Faszie lösen; <b>linken Harnleiter und Gonadengefäße</b> darstellen und schonen.</li>
      <li>Mobilisation der linken Flexur (Bursa omentalis eröffnen, Lig. splenocolicum lösen).</li>
      <li>Absetzen, Anastomose spannungsfrei (Descendorektostomie bzw. Transversodescendostomie).</li>
    </ol>`,
    kritisch:`<ul>
      <li><b>Linker Harnleiter</b> kreuzt die Iliakalgefäße.</li>
      <li><b>Plexus hypogastricus superior</b> an der AMI-Wurzel: nicht zu dicht an der Aorta absetzen.</li>
      <li><b>Milz</b> beim Mobilisieren der Flexur (Kapseleinriss durch Zug).</li>
      <li><b>Durchblutung der Anastomose</b> (Riolan-Anastomose, Randarkade).</li>
    </ul>`,
    komplikationen:`<ul><li>Anastomoseninsuffizienz, Milzverletzung, Harnleiterverletzung, Ischämie des Restkolons.</li></ul>`,
    nachbehandlung:`<p>ERAS, Histologie, Tumorkonferenz.</p>`,
    pruefung:`<ul><li>Was ist die Riolan-Anastomose?</li><li>Welche Nerven sind an der AMI-Wurzel gefährdet, und mit welchen Folgen?</li></ul>`
  },
  sources:KRK_SRC,
  links:[["k","crc"],["op","sigmaresektion"],["op","tme"]],
  cards:[{q:"Riolan-Anastomose?",a:"Gefäßverbindung zwischen A. colica media (AMS) und A. colica sinistra (AMI)."}]
});

fill("op","tme",{
  s:{
    indikation:`<ul>
      <li>Rektumkarzinom des mittleren und unteren Drittels: <b>totale</b> mesorektale Exzision (TME).</li>
      <li>Oberes Drittel: <b>partielle</b> mesorektale Exzision (PME), das Mesorektum wird etwa 5 cm unter dem Tumor quer durchtrennt.</li>
      <li>Ist der Schließmuskel nicht erhaltbar: abdominoperineale Rektumexstirpation mit endständigem Kolostoma.</li>
    </ul>`+H.unsicher("Der Abstand von etwa 5 cm für die PME ist die übliche Regel. Die Details zum Sicherheitsabstand stehen in der Langfassung der Leitlinie und sind hier nicht wörtlich geprüft."),
    aufklaerung:`<ul>
      <li><b>Typisch:</b> vorübergehendes Ileostoma, Wundinfektion, Darmatonie.</li>
      <li><b>Schwer:</b> Anastomoseninsuffizienz (häufigste schwere Komplikation), Störung von Blasenentleerung und Sexualfunktion, LARS, dauerhaftes Stoma, Harnleiterverletzung, Blutung aus dem Venenplexus vor dem Kreuzbein.</li>
    </ul>`,
    lagerung:`<ul><li>Steinschnittlage mit Kopftieflage und Kippung nach rechts, Zugang zum Anus für Klammernahtgerät oder transanale Präparation.</li></ul>`,
    schritte:`<ol>
      <li>Absetzen der A. mesenterica inferior, Mobilisation von Colon descendens und meist der linken Flexur für eine spannungsfreie Anastomose.</li>
      <li>Eintritt in die <b>„heilige Schicht“</b> (Holy Plane) hinter dem Rektum: zwischen mesorektaler Faszie und präsakraler Faszie, scharf präparieren.</li>
      <li>Präparation hinten, seitlich und vorn (vorn vor bzw. hinter der Denonvillier-Faszie je nach Tumorlage) bis zum Beckenboden.</li>
      <li>Hypogastrische Nerven und Plexus pelvicus darstellen und schonen.</li>
      <li>Rektum unterhalb des Tumors absetzen, Präparat bergen.</li>
      <li><b>Kolorektale bzw. koloanale Anastomose</b>, oft mit Pouch oder Seit-zu-End-Technik; Durchblutung prüfen.</li>
      <li>Meist <b>protektives Ileostoma</b> bei tiefer Anastomose.</li>
    </ol>`,
    kritisch:`<ul>
      <li><b>Präsakraler Venenplexus:</b> lebensbedrohliche Blutung, wenn man hinter die präsakrale Faszie gerät.</li>
      <li><b>Nn. hypogastrici und Plexus pelvicus:</b> Blasen- und Sexualfunktionsstörungen.</li>
      <li><b>Linker Harnleiter</b> bei der AMI-Absetzung und im Becken.</li>
      <li>Vorn: <b>Samenbläschen, Prostata</b> bzw. <b>Vagina</b>.</li>
      <li><b>Mesorektale Faszie nicht einreißen</b>: Die Qualität des TME-Präparats (vollständig, fast vollständig, unvollständig) bestimmt das Lokalrezidivrisiko.</li>
    </ul>`,
    komplikationen:`<ul>
      <li><b>Anastomoseninsuffizienz:</b> je nach Ausmaß Antibiotika, endoskopische Vakuumtherapie, Drainage oder Re-Operation.</li>
      <li><b>Präsakrale Blutung:</b> Kompression, Tamponade, spezielle Blutstillung.</li>
      <li><b>Blasenentleerungsstörung:</b> Katheter, Urologie.</li>
    </ul>`,
    nachbehandlung:`<ul><li>ERAS, Stomaversorgung und -schulung, Rückverlagerung des Ileostomas nach Kontrolle der Anastomose.</li><li>Histologie mit Präparatequalität, CRM, Lymphknoten; Tumorkonferenz.</li></ul>`,
    pruefung:`<ul><li>Was ist die „Holy Plane“?</li><li>Wie wird die Qualität eines TME-Präparats beurteilt?</li><li>Warum protektives Ileostoma?</li><li>Was ist der zirkumferenzielle Resektionsrand (CRM)?</li></ul>`
  },
  sources:KRK_SRC.concat([{t:"Studie: Heald RJ, Husband EM, Ryall RD. The mesorectum in rectal cancer surgery – the clue to pelvic recurrence? Br J Surg 1982;69:613–616",u:"https://pubmed.ncbi.nlm.nih.gov/6751457/"}]),
  links:[["k","crc"],["op","stoma"],["notfall","insuffizienz"]],
  cards:[
    {q:"TME vs. PME – wann was?",a:"TME im mittleren und unteren Rektumdrittel; PME im oberen Drittel."},
    {q:"Holy Plane?",a:"Schicht zwischen mesorektaler und präsakraler Faszie – blutarm, onkologisch richtig."},
    {q:"Welche Struktur blutet lebensbedrohlich bei zu tiefer Präparation hinter dem Rektum?",a:"Der präsakrale Venenplexus."}
  ]
});

fill("score","tnm",{
  s:{
    kurz:`<p>Die TNM-Klassifikation der UICC beschreibt die Ausbreitung eines Tumors: <b>T</b> = Primärtumor, <b>N</b> = regionäre Lymphknoten, <b>M</b> = Fernmetastasen. Daraus ergibt sich das <b>UICC-Stadium</b>, das Therapie und Prognose bestimmt.</p>`,
    erklaerung:`<ul>
      <li><b>Präfixe:</b> c = klinisch, p = pathologisch, y = nach Vorbehandlung (z. B. ypT2), r = Rezidiv.</li>
      <li><b>R-Klassifikation:</b> R0 kein Resttumor, R1 mikroskopisch, R2 makroskopisch.</li>
      <li><b>Weitere:</b> L (Lymphgefäßinvasion), V (Veneninvasion), Pn (Perineuralscheide), G (Differenzierung).</li>
    </ul>
    <p><b>Kolorektales Karzinom</b> (TNM 8. Auflage):</p>`+
    H.tbl(["Kategorie","Bedeutung"],[
      ["T1","Submukosa"],["T2","Muscularis propria"],["T3","Durch die Muscularis propria in Subserosa bzw. perikolisches/perirektales Gewebe"],
      ["T4a","Viszerales Peritoneum durchbrochen"],["T4b","Infiltration anderer Organe oder Strukturen"],
      ["N1a / N1b","1 bzw. 2–3 regionäre Lymphknoten"],["N1c","Tumorknötchen (Satelliten) ohne Lymphknotenbefall"],
      ["N2a / N2b","4–6 bzw. 7 oder mehr Lymphknoten"],
      ["M1a","Metastasen in einem Organ, ohne Peritoneum"],["M1b","Metastasen in mehr als einem Organ"],["M1c","Peritonealmetastasen"]
    ],true)+
    `<p>Für eine sichere N-Kategorie sollten mindestens 12 Lymphknoten untersucht sein.</p>`+
    H.unsicher("Inzwischen gibt es die 9. Auflage der UICC. Die Tabellen hier folgen der 8. Auflage, die in Leitlinien und Prüfungen noch verbreitet ist. Abweichungen bitte im Einzelfall prüfen. Weitere Organe (Magen, Ösophagus, Pankreas, Leber) folgen mit den jeweiligen Kapiteln."),
    tabelle:`<p><b>UICC-Stadien kolorektales Karzinom:</b></p>`+
    H.tbl(["Stadium","T","N","M"],[
      ["I","T1–2","N0","M0"],["IIA","T3","N0","M0"],["IIB","T4a","N0","M0"],["IIC","T4b","N0","M0"],
      ["IIIA","T1–2 / T1","N1 (inkl. N1c) / N2a","M0"],["IIIB","T3–4a / T2–3 / T1–2","N1 / N2a / N2b","M0"],
      ["IIIC","T4a / T3–4a / T4b","N2a / N2b / N1–2","M0"],
      ["IVA","jedes T","jedes N","M1a"],["IVB","jedes T","jedes N","M1b"],["IVC","jedes T","jedes N","M1c"]
    ],true),
    pruefung:`<p>Typische Frage: pT3 pN1b M0 beim Kolonkarzinom – Stadium und Therapie? <b>UICC IIIB</b>; adjuvante Chemotherapie (niedriges Risiko: CAPOX 3 Monate).</p>`
  },
  sources:[{t:"Wittekind C (Hrsg.): TNM Klassifikation maligner Tumoren, 8. Auflage. Wiley-VCH 2017 (UICC)",u:"https://www.uicc.org/resources/tnm"}].concat(KRK_SRC),
  links:[["k","crc"]],
  cards:[
    {q:"TNM KRK: Was ist N1c?",a:"Tumorknötchen (Satelliten) im Fettgewebe ohne befallene Lymphknoten."},
    {q:"TNM KRK: M1c?",a:"Peritonealmetastasen."},
    {q:"Mindestzahl untersuchter Lymphknoten beim KRK?",a:"12."},
    {q:"UICC-Stadium T4b N0 M0 beim KRK?",a:"IIC."}
  ],
  quiz:[{q:"Kolonkarzinom pT2 pN0 (0/18) M0. UICC-Stadium?",o:["I","IIA","IIIA","IIB"],c:0,e:"T1–2 N0 M0 = Stadium I."}]
});
