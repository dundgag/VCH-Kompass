// Inhaltsblock 1: Appendizitis, Appendektomie, Alvarado
fill("k","appendizitis",{
  s:{
    kurz:`<ul>
      <li><b>Typisch:</b> Schmerz erst um den Nabel, dann im rechten Unterbauch, dazu Appetitlosigkeit, Übelkeit und leichtes Fieber.</li>
      <li><b>Abklären:</b> Untersuchung, Temperatur, Blutbild und CRP, Urinstix, bei Frauen im gebärfähigen Alter ein Schwangerschaftstest. Erste Bildgebung ist die <b>Sonografie</b>.</li>
      <li><b>Einteilen</b> in unkompliziert oder kompliziert (Gangrän, Perforation, Phlegmone, Abszess), denn davon hängt die Therapie ab.</li>
      <li><b>Standard ist die laparoskopische Appendektomie.</b> Bei unkomplizierter Appendizitis kann die OP 12–24 Stunden nach Beginn der Antibiose erfolgen; bei Patienten ab 65 Jahren oder mit Begleiterkrankungen innerhalb von 12 Stunden.</li>
      <li><b>Freie Perforation:</b> sofort operieren.</li>
      <li>Antibiotika allein sind bei unkomplizierter Appendizitis möglich, die Operation ist aber wirksamer. Bei Appendikolith wird operiert.</li>
    </ul>`,
    definition:`<p>Die Appendizitis ist eine akute Entzündung der Appendix vermiformis. Sie ist einer der häufigsten Gründe für eine Notfalloperation am Bauch. Am häufigsten erkranken Jugendliche und junge Erwachsene, sie kommt aber in jedem Alter vor.</p>
      <p>Das Durchschnittsalter der operierten Patienten steigt seit Jahren. Damit wird auch ein Tumor als Ursache wichtiger, vor allem bei älteren Patienten.</p>`,
    anatomie:`<ul>
      <li>Die Appendix entspringt dort, wo die drei Tänien am Zäkum zusammenlaufen. Deshalb findet man sie auch bei ungewöhnlicher Lage, indem man den Tänien folgt.</li>
      <li>Die Spitze kann in sehr verschiedene Richtungen zeigen, zum Beispiel retrozäkal, ins kleine Becken oder hinter das terminale Ileum. Das erklärt die vielen untypischen Beschwerdebilder.</li>
      <li>Die Blutversorgung kommt über die <b>A. appendicularis</b> aus der A. ileocolica. Sie verläuft im Mesoappendix und muss bei der Operation sicher versorgt werden.</li>
    </ul>`,
    entstehung:`<p>Der genaue Weg ist nicht vollständig geklärt. Am ehesten läuft folgende Kette ab:</p>
      <ol>
        <li><b>Verschluss des Lumens</b>, zum Beispiel durch einen Kotstein (Appendikolith), geschwollenes Lymphgewebe oder seltener einen Tumor.</li>
        <li>Schleim und Bakterien stauen sich, der <b>Druck im Lumen steigt</b>.</li>
        <li>Der Druck behindert zuerst den venösen Abfluss, dann die arterielle Durchblutung. Die <b>Wand wird minderdurchblutet</b>.</li>
        <li>Bakterien dringen in die geschädigte Wand ein: Aus der Entzündung der Schleimhaut wird eine <b>phlegmonöse</b>, dann eine <b>gangränöse</b> Appendizitis.</li>
        <li>Die abgestorbene Wand reißt: <b>Perforation</b>. Je nach Abwehr entsteht ein umschriebener Abszess oder eine Peritonitis.</li>
      </ol>
      <p><b>Warum wandert der Schmerz?</b> Anfangs ist nur das viszerale Peritoneum gereizt. Dessen Fasern melden Schmerz unscharf in die Mitte des Bauchs, also um den Nabel. Erst wenn die Entzündung das parietale Peritoneum erreicht, wird der Schmerz somatisch und genau im rechten Unterbauch spürbar.</p>`+
      H.unsicher("Nicht jede Appendizitis schreitet bis zur Perforation fort. Ein Teil heilt offenbar von selbst ab. Das ist ein Grund, warum eine alleinige Antibiotikatherapie überhaupt funktionieren kann."),
    klinik:`<ul>
      <li>Schmerzwanderung vom Nabel in den rechten Unterbauch, Appetitlosigkeit, Übelkeit, Erbrechen, leichtes Fieber.</li>
      <li><b>Untersuchungszeichen:</b> Druckschmerz am McBurney- und Lanz-Punkt, Loslassschmerz (Blumberg-Zeichen, kontralateral), Rovsing-Zeichen (Schmerz rechts beim Ausstreichen des Kolons von links), Psoas-Zeichen (Schmerz beim Anheben des rechten Beins gegen Widerstand), Erschütterungsschmerz.</li>
      <li><b>Untypische Verläufe:</b>
        <ul>
          <li>Retrozäkale Lage: eher Flanken- oder Rückenschmerz, wenig Abwehrspannung.</li>
          <li>Lage im Becken: Schmerz bei der rektalen Untersuchung, Durchfall oder Beschwerden beim Wasserlassen.</li>
          <li>Ältere Menschen: wenig Beschwerden, wenig Fieber, häufiger schon perforiert, wenn sie kommen.</li>
          <li>Schwangerschaft: Der Schmerz liegt mit wachsendem Uterus höher.</li>
        </ul></li>
    </ul>`,
    diagnostik:`<p>Die Diagnostik folgt einer festen Reihenfolge. Ziel ist, vor der Behandlung zwischen unkompliziert und kompliziert zu unterscheiden.</p>
      <ol>
        <li><b>Anamnese und Untersuchung</b>, Temperatur.</li>
        <li><b>Labor:</b> Leukozyten und CRP. Ein einzelner normaler Wert schließt eine Appendizitis nicht aus.</li>
        <li><b>Urinstix</b>, um Harnwegsinfekt und Harnstein abzugrenzen. Leukozyten im Urin kommen aber auch vor, wenn die entzündete Appendix dem Harnleiter oder der Blase anliegt.</li>
        <li><b>Schwangerschaftstest</b> bei Frauen im gebärfähigen Alter.</li>
        <li><b>Score</b> (z. B. Alvarado oder AIR) kann helfen, die Wahrscheinlichkeit einzuschätzen.</li>
        <li><b>Sonografie</b> als erste Bildgebung. Hinweise sind eine verdickte, nicht komprimierbare Appendix, entzündlich verdichtetes Fett ringsum, freie Flüssigkeit oder ein Appendikolith.</li>
        <li><b>CT</b>, wenn die Sonografie keine Klarheit bringt, besonders bei älteren Patienten. Bei jungen Patienten und Schwangeren sind Sonografie und MRT der CT vorzuziehen.</li>
      </ol>`+
      H.unsicher("Als Grenzwert für den Durchmesser der Appendix in der Sonografie werden meist etwa 6 mm genannt. Die Leitlinie legt keinen Wert fest; entscheidend ist das Gesamtbild."),
    klassifikation:`<p>Die Leitlinie verwendet die Einteilung der EAES:</p>`+
      H.tbl(["Form","Merkmale","Folge für die Therapie"],[
        ["Unkompliziert","Entzündete Appendix ohne Gangrän, Phlegmone, eitrige freie Flüssigkeit oder Abszess","OP (Standard) oder im Einzelfall Antibiotika allein"],
        ["Kompliziert","Gangrän mit oder ohne Perforation, periappendizitische Phlegmone, freie Flüssigkeit oder Abszess","OP; bei Abszess auch Antibiotika mit Drainage"]
      ],true)+
      `<p>Der Pathologe beschreibt außerdem Stadien von der katarrhalischen über die phlegmonöse und gangränöse bis zur perforierten Appendizitis.</p>`,
    therapie:`<p><b>Antibiotika</b> beginnen, sobald die Diagnose gestellt ist. Die Wahl richtet sich nach dem Hausstandard und der Resistenzlage; Dosierung nach Fachinformation.</p>
      <p><b>Konservativ (nur unkomplizierte Appendizitis):</b> Eine alleinige Antibiotikatherapie ist möglich, die Operation ist aber wirksamer. Bei einem Appendikolith wird primär operiert. Schlägt die Antibiotikatherapie fehl, folgt zügig die Appendektomie. Der Patient muss wissen, dass die Entzündung wiederkommen kann.</p>`+
      H.studie("In der finnischen APPAC-Studie brauchte nach 5 Jahren etwa ein Drittel bis zwei Fünftel der antibiotisch behandelten Patienten doch eine Appendektomie (Salminen P et al., JAMA 2018).")+
      `<p><b>Interventionell:</b> Ein periappendizitischer Abszess kann mit Antibiotika und einer sonografisch oder CT-gesteuert gelegten Drainage behandelt werden.</p>
      <p><b>Operativ:</b></p>
      <ul>
        <li><b>Laparoskopische Appendektomie</b> ist bei Erwachsenen der Standard.</li>
        <li><b>Zeitpunkt:</b> Bei unkomplizierter Appendizitis kann nach Beginn der Antibiose 12–24 Stunden gewartet werden, ohne dass mehr Komplikationen auftreten. Patienten ab 65 Jahren oder mit Begleiterkrankungen werden innerhalb von 12 Stunden operiert. Eine <b>freie Perforation</b> wird sofort operiert.</li>
        <li><b>Phlegmone:</b> Stabile Patienten ohne Risikofaktoren können antibiotisch behandelt werden. Patienten mit Risikofaktoren werden zügig operiert, möglichst laparoskopisch.</li>
        <li>Eine <b>Intervallappendektomie</b> nach konservativ behandeltem Abszess ist kein Routinevorgehen. Man erwägt sie bei anhaltenden Beschwerden.</li>
        <li><b>Schwangerschaft:</b> Wegen des Risikos einer Fehlgeburt wird dringlich operiert, die Laparoskopie ist dabei möglich.</li>
      </ul>`,
    komplikationen:`<ul>
      <li><b>Ohne Behandlung:</b> Perforation, Abszess (perityphlitisch oder im Douglas-Raum), diffuse Peritonitis, Sepsis.</li>
      <li><b>Nach der Operation:</b> Wundinfektion, intraabdomineller Abszess, Insuffizienz des Appendixstumpfs, Blutung, Darmatonie, später Verwachsungen und Narbenhernie.</li>
      <li><b>Zufallsbefund in der Histologie:</b> Neoplasien wie neuroendokrine Tumoren, muzinöse Neoplasien (LAMN) oder ein Adenokarzinom.</li>
    </ul>`,
    nachsorge:`<ul>
      <li>Kostaufbau und Mobilisation in der Regel ab dem OP-Tag.</li>
      <li>Bei unkomplizierter Appendizitis reicht meist eine einmalige perioperative Antibiotikagabe. Bei Peritonitis, Abszess oder eindeutiger Perforation wird sie nach der Operation fortgesetzt.</li>
      <li><b>Den Histologiebefund immer lesen und besprechen.</b> Eine muzinöse Neoplasie (LAMN) oder ein Tumor braucht eine eigene Weiterbehandlung, für LAMN nach der S2k-Leitlinie.</li>
    </ul>`,
    stimmt:
      H.stimmt("Kein Schmerzmittel, bevor der Chirurg untersucht hat","stimmt nicht","Eine angemessene Schmerztherapie verschleiert die Diagnose nicht und macht die Untersuchung nicht unzuverlässiger. Wer starke Schmerzen hat, wird behandelt."+H.studie("Cochrane-Review: Manterola C et al. 2011, Analgesie beim akuten Abdomen ohne Nachteil für die Diagnose."))+
      H.stimmt("Appendizitis wird sofort operiert, auch nachts","nur teilweise","Bei unkomplizierter Appendizitis ist es nach Beginn der Antibiose vertretbar, 12–24 Stunden zu warten. Sofort operiert wird bei freier Perforation. Ältere Patienten und Patienten mit Begleiterkrankungen sollen innerhalb von 12 Stunden operiert werden.")+
      H.stimmt("Sieht die Appendix in der Laparoskopie normal aus, bleibt sie drin","stimmt nicht","Findet sich keine andere Ursache für die Beschwerden, soll die Appendix entfernt werden. Erklärt ein anderer Befund die Beschwerden, wird dieser behandelt.")+
      H.stimmt("Leukozyten im Urin sprechen gegen eine Appendizitis","stimmt nicht","Liegt die entzündete Appendix am Harnleiter oder an der Blase, finden sich oft Leukozyten im Urin.")+
      H.stimmt("Antibiotika statt OP sind für alle eine gute Wahl","stimmt nicht","Das gilt nur für die unkomplizierte Appendizitis ohne Appendikolith. Ein Teil der Patienten braucht später doch eine Operation, und eine Neoplasie bleibt unentdeckt, wenn nicht operiert wird."),
    pruefung:`<p><b>Typische Fallen:</b></p>
      <ul>
        <li>Schwangerschaftstest vergessen, Extrauteringravidität übersehen.</li>
        <li>Ältere Patienten mit milden Beschwerden unterschätzen.</li>
        <li>Histologie nicht nachverfolgen.</li>
      </ul>
      <p><b>Typische Fragen:</b></p>
      <ul>
        <li>Erklären Sie, warum der Schmerz vom Nabel in den rechten Unterbauch wandert.</li>
        <li>Welche Differenzialdiagnosen bedenken Sie bei einer jungen Frau mit Schmerzen im rechten Unterbauch? (Extrauteringravidität, Adnexitis, stielgedrehte oder rupturierte Ovarialzyste, Harnwegsinfekt oder Harnstein, Lymphadenitis mesenterialis, Morbus Crohn.)</li>
        <li>Wann ist eine konservative Therapie vertretbar, und wann nicht?</li>
        <li>Was tun Sie, wenn die Appendix in der Laparoskopie unauffällig ist?</li>
      </ul>`,
    leitlinie:`<p>Die S1-Leitlinie wurde von einer Expertengruppe der DGAV ohne formale Empfehlungsgrade erstellt. Ihre Empfehlungen sind deshalb hier als Expertenkonsens markiert.</p>`+
      H.rec("EK","Appendizitis vor der Behandlung als unkompliziert oder kompliziert einordnen (Einteilung der EAES).","Empfehlung 1")+
      H.rec("EK","Bildgebung vor der Behandlung, als erste Methode die Sonografie. Bei Jungen und Schwangeren Sonografie und MRT statt CT.","Empfehlungen 4–6")+
      H.rec("EK","Laparoskopische Appendektomie ist der Standard bei Erwachsenen.","Empfehlung 7")+
      H.rec("EK","Freie Perforation sofort operieren. Unkompliziert: Aufschub um 12–24 Stunden nach Beginn der Antibiose möglich; ab 65 Jahren oder bei Begleiterkrankungen innerhalb von 12 Stunden.","Empfehlungen 8 und 9")+
      H.rec("EK","Bei Appendikolith primär operieren; nach erfolgloser Antibiotikatherapie zügig operieren.","Empfehlungen 13 und 14")+
      H.recBundle("Weitere Empfehlungen (gebündelt)",[
        "Labor, Temperatur, Urinstix, Schwangerschaftstest bei Frauen im gebärfähigen Alter.",
        "Scores wie Alvarado oder AIR können verwendet werden.",
        "Diagnostische Laparoskopie in begründeten Fällen.",
        "Unauffällige Appendix ohne andere Ursache: entfernen.",
        "Unkomplizierte Appendizitis: Antibiotika allein möglich, OP aber wirksamer.",
        "Phlegmone ohne Risikofaktoren: Antibiotika allein möglich; mit Risikofaktoren zügige OP.",
        "Abszess: Antibiotika mit Drainage möglich. Intervallappendektomie nicht routinemäßig.",
        "Antibiose sofort nach Diagnose. Unkompliziert: einmalig perioperativ. Kompliziert: postoperativ fortsetzen bei Peritonitis, Abszess oder Perforation.",
        "Schwangerschaft: dringliche Appendektomie, laparoskopisch möglich."
      ])
  },
  sources:[src("appendizitis"), src("lamn"),
    {t:"Studie: Manterola C et al. Analgesia in patients with acute abdominal pain. Cochrane Database Syst Rev 2011;(1):CD005660",u:"https://pubmed.ncbi.nlm.nih.gov/21249672/"},
    {t:"Studie: Salminen P et al. Five-Year Follow-up of Antibiotic Therapy for Uncomplicated Acute Appendicitis in the APPAC Randomized Clinical Trial. JAMA 2018;320:1259–1265",u:"https://pubmed.ncbi.nlm.nih.gov/30264120/"}],
  links:[["score","alvarado"],["op","appendektomie"],["notfall","akutes-abdomen"],["score","clavien"]],
  cards:[
    {q:"Appendizitis: Welche erste Bildgebung empfiehlt die Leitlinie?",a:"Die Sonografie. Bei Jungen und Schwangeren Sonografie und MRT statt CT; CT bei unklarem Befund."},
    {q:"Wann wird eine Appendizitis sofort operiert?",a:"Bei freier Perforation."},
    {q:"Wie lange darf eine unkomplizierte Appendizitis nach Beginn der Antibiose bis zur OP warten?",a:"12–24 Stunden, außer bei Patienten ab 65 Jahren oder mit Begleiterkrankungen: innerhalb von 12 Stunden."},
    {q:"Wann ist eine alleinige Antibiotikatherapie bei Appendizitis nicht sinnvoll?",a:"Bei Appendikolith und bei komplizierter Appendizitis mit Risikofaktoren."},
    {q:"Warum wandert der Appendizitis-Schmerz?",a:"Erst viszeraler Schmerz (unscharf, periumbilikal), dann Reizung des parietalen Peritoneums (somatisch, lokal im rechten Unterbauch)."},
    {q:"Unauffällige Appendix in der Laparoskopie, keine andere Ursache – was tun?",a:"Appendix entfernen."}
  ],
  quiz:[
    {q:"Eine 24-Jährige hat Schmerzen im rechten Unterbauch. Was gehört vor jeder Bildgebung dazu?",o:["CT mit Kontrastmittel","Schwangerschaftstest","Koloskopie","Laparoskopie"],c:1,e:"Bei Frauen im gebärfähigen Alter gehört ein Schwangerschaftstest zur Basisdiagnostik."},
    {q:"Unkomplizierte Appendizitis mit Appendikolith. Was empfiehlt die Leitlinie?",o:["Antibiotika allein","Primäre Appendektomie","Abwarten ohne Therapie","Intervallappendektomie nach 6 Wochen"],c:1,e:"Mit Appendikolith versagt die konservative Therapie häufiger; deshalb wird primär operiert."},
    {q:"Wie lange wird nach Appendektomie bei unkomplizierter Appendizitis in der Regel antibiotisch behandelt?",o:["Einmalig perioperativ","3 Tage","7 Tage","14 Tage"],c:0,e:"Eine einmalige perioperative Gabe reicht meist; fortgesetzt wird nur in begründeten Fällen."}
  ]
});

fill("op","appendektomie",{
  s:{
    indikation:`<ul>
      <li><b>Indikation:</b> akute Appendizitis, unkompliziert oder kompliziert; Versagen der Antibiotikatherapie; unauffällige Appendix in der diagnostischen Laparoskopie ohne andere Ursache.</li>
      <li><b>Standard:</b> laparoskopisch. Offen (Wechselschnitt) zum Beispiel, wenn keine Laparoskopie möglich ist.</li>
      <li><b>Kontraindikationen:</b> keine absoluten bei der Notfallindikation. Bei stabiler Phlegmone ohne Risikofaktoren oder bei Abszess kann zunächst konservativ behandelt werden.</li>
    </ul>`,
    aufklaerung:`<ul>
      <li><b>Typisch:</b> Wundinfektion, Blutung, Abszess im Bauch, Darmatonie, Schmerzen an den Trokarstellen.</li>
      <li><b>Selten und schwer:</b> Insuffizienz des Appendixstumpfs mit Peritonitis und erneuter Operation, Verletzung von Darm, Harnleiter oder Gefäßen, Wechsel auf den offenen Zugang, Erweiterung bis zur Ileozäkalresektion, Narbenhernie.</li>
      <li>Histologischer Zufallsbefund (z. B. Tumor), der eine weitere Operation nötig machen kann.</li>
      <li>Alternative: Antibiotikatherapie mit dem Risiko, dass die Entzündung wiederkommt.</li>
    </ul>`,
    lagerung:`<ul>
      <li>Rückenlage, linker Arm angelagert. Operateur und Kamera stehen links, der Monitor rechts.</li>
      <li>Kopftieflage und Kippung nach links, damit der Dünndarm aus dem rechten Unterbauch fällt.</li>
      <li><b>Trokare</b> (häufige Variante): Optik am Nabel, je ein Arbeitstrokar suprapubisch und im linken Unterbauch. Die genaue Anordnung ist hausabhängig.</li>
      <li>Blase vor der Operation entleeren lassen, sonst ist sie beim suprapubischen Trokar in Gefahr.</li>
    </ul>`,
    schritte:`<ol>
      <li>Pneumoperitoneum, Optik einführen, <b>gesamten Bauch inspizieren</b>: Eiter, Adnexe, terminales Ileum (Meckel-Divertikel), Sigma.</li>
      <li>Appendix aufsuchen, dazu den Tänien des Zäkums folgen. Verklebungen stumpf lösen.</li>
      <li><b>Mesoappendix</b> mit der A. appendicularis absetzen, zum Beispiel mit bipolarer Koagulation, Ultraschallschere oder Clips.</li>
      <li><b>Appendixbasis</b> versorgen: Schlingenligaturen oder ein Klammernahtgerät. Ein Stapler ist sinnvoll, wenn die Basis selbst entzündet ist; dann wird ein Rand Zäkum mitgenommen.</li>
      <li>Appendix im <b>Bergebeutel</b> entfernen, damit die Trokarwunde nicht infiziert wird.</li>
      <li>Eiter absaugen, Abszesshöhle säubern. Eine Drainage wird nicht routinemäßig eingelegt.</li>
      <li>Trokare unter Sicht entfernen, Faszie am Nabel verschließen.</li>
    </ol>`,
    kritisch:`<ul>
      <li><b>Appendixbasis am Zäkum:</b> Ein zu langer Stumpf kann sich erneut entzünden (Stumpfappendizitis); eine schlecht versorgte entzündete Basis führt zur Stumpfinsuffizienz.</li>
      <li><b>Terminales Ileum und Zäkum:</b> Verletzung beim Lösen von Verklebungen und durch Hitze der Koagulation.</li>
      <li><b>Rechter Harnleiter und Iliakalgefäße</b> unter dem Peritoneum, vor allem bei Lage im Becken.</li>
      <li><b>A. appendicularis:</b> Nachblutung, wenn sie nicht sicher verschlossen ist.</li>
      <li>Bei Frauen: <b>Adnexe</b> mit beurteilen.</li>
    </ul>`,
    komplikationen:`<ul>
      <li><b>Intraabdomineller Abszess:</b> Antibiotika und Drainage, meist CT-gesteuert.</li>
      <li><b>Stumpfinsuffizienz:</b> Peritonitis, Re-Laparoskopie, Übernähung oder Klammernahtresektion, selten Ileozäkalresektion.</li>
      <li><b>Nachblutung:</b> je nach Kreislauf beobachten oder revidieren.</li>
      <li><b>Wundinfektion:</b> Wunde eröffnen und spülen.</li>
    </ul>`,
    nachbehandlung:`<ul>
      <li>Trinken und Essen ab dem OP-Tag, früh mobilisieren.</li>
      <li>Antibiose bei unkompliziertem Befund einmalig; bei Peritonitis, Abszess oder Perforation fortsetzen.</li>
      <li>Histologie nachverfolgen und dem Patienten mitteilen.</li>
    </ul>`,
    pruefung:`<ul>
      <li>Wie finden Sie eine schwer auffindbare Appendix? (Den Tänien bis zur Basis folgen.)</li>
      <li>Wann verwenden Sie einen Stapler statt Schlingen? (Bei entzündeter Basis.)</li>
      <li>Was bedeutet ein muzinöser Befund in der Histologie für das weitere Vorgehen?</li>
    </ul>`
  },
  sources:[src("appendizitis"), src("lamn")],
  links:[["k","appendizitis"],["score","clavien"]],
  cards:[{q:"Appendektomie: Wie findet man die Appendix sicher?",a:"Den Tänien des Zäkums folgen; sie laufen an der Appendixbasis zusammen."},
         {q:"Appendektomie: Warum Bergebeutel?",a:"Damit infiziertes Gewebe nicht die Trokarwunde verunreinigt."}]
});

// Alvarado: Leitlinienbezug ergänzen
(function(){
  const a = SCORES.find(x=>x.id==="alvarado");
  a.status = "fertig";
  a.s.erklaerung = `<p>Acht Kriterien, zusammen höchstens 10 Punkte. Die Grenzwerte stammen aus der Originalarbeit; in späteren Arbeiten werden sie teils anders gesetzt.</p>
    <p>Die S1-Leitlinie Appendizitis nennt den Alvarado-Score und den AIR-Score als mögliche Hilfen. Ein Score ersetzt nicht Untersuchung und Bildgebung; die Leitlinie empfiehlt Bildgebung vor der Behandlung.</p>`+
    H.unsicher("Wie die Punktbereiche genau zu deuten sind, wird in der Literatur nicht einheitlich gehandhabt.");
  a.sources.unshift(src("appendizitis"));
})();
