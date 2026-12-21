// Inhaltsblock 1: Leistenhernie, Narbenhernie, Lichtenstein, TAPP, TEP, EHS-Klassifikation
const HINWEIS_INTERNATIONAL = H.unsicher("Für Hernien gibt es keine eigene deutsche S3-Leitlinie. Die DGAV und die Deutsche Herniengesellschaft stützen sich auf die internationalen Leitlinien (HerniaSurge, EHS). Deren Empfehlungsstärken folgen GRADE (stark/schwach) und sind nicht mit A/B/0 gleichzusetzen.");

fill("k","leistenhernie",{
  syn:["Inguinalhernie","Leistenbruch","Femoralhernie"],
  s:{
    kurz:`<ul>
      <li><b>Diagnose</b> meist durch Untersuchung im Stehen und beim Pressen. Ultraschall nur, wenn der Befund unklar ist.</li>
      <li><b>Mann ohne oder mit geringen Beschwerden:</b> Abwarten ist eine Option (watchful waiting); viele werden später doch operiert.</li>
      <li><b>Frau:</b> immer an eine <b>Femoralhernie</b> denken; bevorzugt laparoendoskopisch operieren. Femoralhernien zeitnah versorgen.</li>
      <li><b>Standard ist die Netzreparation:</b> Lichtenstein offen oder TAPP/TEP laparoendoskopisch. Bei Erfahrung und Ausstattung wird für die primäre einseitige Hernie die laparoendoskopische Technik empfohlen.</li>
      <li><b>Inkarzeration</b> (harte, schmerzhafte, nicht reponierbare Vorwölbung): Notfall.</li>
    </ul>`,
    definition:`<ul>
      <li>Eine Leistenhernie ist eine Ausstülpung von Peritoneum (Bruchsack) durch eine Lücke in der Leistenregion. Im Bruchsack können Fett, Darm oder andere Organe liegen.</li>
      <li>Die Leistenhernie ist die häufigste Hernie. Männer sind deutlich häufiger betroffen als Frauen.</li>
      <li><b>Femoralhernie</b> (Schenkelhernie): Durchtritt unter dem Leistenband medial der Femoralvene. Häufiger bei Frauen und mit hohem Risiko einzuklemmen.</li>
    </ul>`,
    anatomie:`<ul>
      <li><b>Leistenkanal:</b> Er zieht schräg von lateral oben (innerer Leistenring) nach medial unten (äußerer Leistenring). Darin liegen beim Mann der Samenstrang, bei der Frau das Lig. teres uteri.</li>
      <li><b>Indirekte (laterale) Hernie:</b> Durchtritt durch den inneren Leistenring, <b>lateral der epigastrischen Gefäße</b>, entlang des Samenstrangs. Häufig angeboren durch einen offenen Processus vaginalis.</li>
      <li><b>Direkte (mediale) Hernie:</b> Durchtritt durch die Hinterwand des Leistenkanals im <b>Hesselbach-Dreieck</b>, <b>medial der epigastrischen Gefäße</b>. Fast immer erworben.</li>
      <li><b>Nerven</b> (wichtig bei Lichtenstein): N. ilioinguinalis, N. iliohypogastricus, R. genitalis des N. genitofemoralis.</li>
      <li><b>Von innen</b> (wichtig bei TAPP/TEP): Myopectineal-Orifizium nach Fruchaud mit allen drei Bruchpforten; das „Triangle of Doom“ (Iliakalgefäße) und das „Triangle of Pain“ (Nerven) zwischen Ductus deferens und Gonadengefäßen bzw. lateral davon.</li>
    </ul>`,
    entstehung:`<ol>
      <li><b>Indirekt:</b> Der Processus vaginalis, der beim Abstieg des Hodens entsteht, verschließt sich nicht vollständig. Es bleibt ein vorgeformter Bruchsack.</li>
      <li><b>Direkt:</b> Die Hinterwand des Leistenkanal wird nur von der Fascia transversalis gebildet. Mit dem Alter und bei Kollagenstörungen wird sie schwächer.</li>
      <li>Ein wiederholt erhöhter Druck im Bauch (Husten, Pressen, schweres Heben, Aszites) drückt Peritoneum in die Schwachstelle.</li>
      <li>Die Lücke wird mit der Zeit größer, der Bruchsack füllt sich.</li>
      <li>Ist die Bruchpforte eng, kann sich der Inhalt einklemmen: Zuerst staut sich das venöse Blut, das Gewebe schwillt an, dann wird die arterielle Durchblutung abgeschnürt. Es droht die <b>Nekrose</b> des Darms.</li>
    </ol>`,
    klinik:`<ul>
      <li>Schwellung in der Leiste, die beim Pressen größer wird und im Liegen verschwindet; Ziehen oder Druckgefühl.</li>
      <li>Viele Hernien machen keine Beschwerden.</li>
      <li><b>Inkarzeration:</b> plötzlich harte, schmerzhafte, nicht reponierbare Schwellung, oft mit Übelkeit, Erbrechen und Ileus. Rötung der Haut ist ein spätes Zeichen.</li>
    </ul>`,
    diagnostik:`<ol>
      <li><b>Untersuchung im Stehen und Liegen</b>, mit Husten und Pressen. Seitenvergleich.</li>
      <li><b>Ultraschall</b> bei unklarem Befund, zum Beispiel Beschwerden ohne tastbare Hernie.</li>
      <li>MRT oder CT nur in Ausnahmen (unklarer Leistenschmerz, Verdacht auf andere Ursache).</li>
      <li>Bei Inkarzeration mit Ileus: Labor (Laktat, Entzündung), Bildgebung nach Klinik; die Operation nicht verzögern.</li>
    </ol>`,
    klassifikation:`<p>Die <b>EHS-Klassifikation</b> beschreibt Lage (lateral, medial, femoral), Größe der Bruchpforte und ob es ein Rezidiv ist. Siehe Scores.</p>`,
    therapie:`<p><b>Abwarten (watchful waiting):</b> Bei Männern mit keinen oder geringen Beschwerden eine Option. Der Patient muss wissen, dass viele später doch operiert werden und dass eine Einklemmung selten, aber möglich ist.</p>
      <p><b>Operativ:</b></p>
      <ul>
        <li><b>Netz ist Standard</b> für die meisten Patienten. Eine Naht ohne Netz ist nur nach sorgfältiger Auswahl sinnvoll; dann ist die <b>Shouldice-Technik</b> die empfohlene Nahtmethode.</li>
        <li><b>Lichtenstein</b> (offen, Netz vor der Hinterwand) oder <b>TAPP/TEP</b> (laparoendoskopisch, Netz hinter der Bauchwand im präperitonealen Raum).</li>
        <li>Für die <b>primäre einseitige Leistenhernie</b> wird die laparoendoskopische Technik empfohlen, wenn Erfahrung und Ausstattung da sind. Lichtenstein bleibt für bestimmte Patienten die bessere Wahl, zum Beispiel wenn eine Vollnarkose vermieden werden soll.</li>
        <li><b>Frauen und Femoralhernien:</b> bevorzugt laparoendoskopisch, weil so auch eine Femoralhernie gesehen und mit versorgt wird.</li>
        <li><b>Beidseitige Hernie oder Rezidiv nach offener OP:</b> laparoendoskopisch, weil beide Seiten bzw. ein unvernarbter Weg genutzt werden.</li>
        <li><b>Rezidiv nach laparoendoskopischer OP:</b> eher offen (Lichtenstein).</li>
        <li>Offene Operation: örtliche Betäubung des Operationsgebiets wird empfohlen; eine Spinalanästhesie eher vermeiden, weil sie das Risiko eines Harnverhalts erhöht.</li>
        <li>Keine routinemäßige Drainage.</li>
      </ul>`,
    komplikationen:`<ul>
      <li><b>Der Hernie:</b> Inkarzeration, Darmnekrose, Ileus.</li>
      <li><b>Der Operation:</b> Hämatom, Serom, Wundinfektion, Netzinfektion, Harnverhalt, Verletzung von Samenstrang oder Hodengefäßen (Hodenatrophie), Rezidiv.</li>
      <li><b>Chronischer Leistenschmerz</b> ist die häufigste belastende Spätfolge. Darüber muss aufgeklärt werden.</li>
    </ul>`,
    nachsorge:`<ul>
      <li>Meist ambulant oder kurzstationär.</li>
      <li>Die Belastung wird nach Beschwerden gesteigert. Ein festes, langes Hebeverbot ist nicht nötig.</li>
      <li>Bei neuer Schwellung oder anhaltenden Schmerzen erneut untersuchen.</li>
    </ul>`,
    stimmt:
      H.stimmt("Nach einer Leistenbruch-OP sechs Wochen nichts heben","stimmt so nicht","Patienten können die Belastung nach Beschwerden steigern. Lange starre Hebeverbote bringen keinen Vorteil.")+
      H.stimmt("Jeder Leistenbruch muss operiert werden","stimmt nicht","Bei Männern ohne oder mit geringen Beschwerden ist Abwarten eine Option. Bei Frauen und bei Femoralhernien wird dagegen zeitnah operiert.")+
      H.stimmt("Direkte Hernien liegen lateral der epigastrischen Gefäße","falsch herum","Direkte Hernien liegen <b>medial</b>, indirekte <b>lateral</b> der epigastrischen Gefäße."),
    pruefung:`<p><b>Typische Fallen:</b></p>
      <ul>
        <li>Femoralhernie bei Frauen übersehen.</li>
        <li>Direkte und indirekte Hernie verwechseln.</li>
        <li>Nerven bei Lichtenstein nicht darstellen.</li>
      </ul>
      <p><b>Typische Fragen:</b></p>
      <ul>
        <li>Beschreiben Sie den Leistenkanal mit Wänden und Inhalt.</li>
        <li>Was ist das Triangle of Doom und das Triangle of Pain?</li>
        <li>Wann operieren Sie offen, wann laparoendoskopisch?</li>
        <li>Was ist eine Richter-Hernie? (Nur ein Teil der Darmwand ist eingeklemmt; die Passage kann erhalten sein, trotzdem droht die Nekrose.)</li>
      </ul>`,
    leitlinie:HINWEIS_INTERNATIONAL+
      H.rec("S","Netzreparation für die meisten Patienten mit Leistenhernie.","HerniaSurge-Update 2023")+
      H.rec("S","Laparoendoskopische Reparation der primären einseitigen Leistenhernie, wenn Erfahrung und Ausstattung vorhanden sind.","HerniaSurge-Update 2023 (Empfehlung hochgestuft)")+
      H.rec("S","Wenn ohne Netz operiert wird: Shouldice-Technik.","HerniaSurge-Update 2023")+
      H.rec("S","Bei Lichtenstein ein leichtgewichtiges Netz, um chronische Schmerzen und Fremdkörpergefühl zu verringern.","HerniaSurge-Update 2023")+
      H.recBundle("Weitere Empfehlungen (gebündelt)",[
        "Naht ohne Netz nach sorgfältiger Auswahl und gemeinsamer Entscheidung möglich (schwach).",
        "Offenes präperitoneales Netz als Alternative zu Lichtenstein (schwach).",
        "Ob eine stumme Hernie der Gegenseite mitversorgt wird, bei der Aufklärung besprechen (schwach).",
        "Bei großen direkten Hernien in laparoendoskopischer Technik ein schwereres Netz, um Rezidive zu senken.",
        "Watchful waiting bei Männern mit keinen oder geringen Beschwerden als Option; Femoralhernien zeitnah mit Netz versorgen, bevorzugt laparoendoskopisch (HerniaSurge 2018, deutscher Kommentar).",
        "Keine routinemäßige Drainage; offene Reparation mit örtlicher Betäubung des OP-Gebiets."
      ])
  },
  sources:[src("herniasurge23"), src("herniasurge"), src("herniasurgeDE")],
  links:[["score","ehs"],["op","lichtenstein"],["op","tapp"],["op","tep"],["notfall","inkarzeration"],["k","schenkelhernie"]],
  cards:[
    {q:"Direkte vs. indirekte Leistenhernie – Lage zu den epigastrischen Gefäßen?",a:"Direkt: medial (Hesselbach-Dreieck). Indirekt: lateral (innerer Leistenring)."},
    {q:"Warum bei Frauen mit Leistenhernie bevorzugt laparoendoskopisch operieren?",a:"Femoralhernien sind häufig und werden so sicher erkannt und mit versorgt."},
    {q:"Welche drei Nerven werden bei Lichtenstein dargestellt?",a:"N. ilioinguinalis, N. iliohypogastricus, R. genitalis des N. genitofemoralis."},
    {q:"Empfohlene Nahttechnik, wenn ohne Netz operiert wird?",a:"Shouldice."},
    {q:"Was ist eine Richter-Hernie?",a:"Nur ein Teil der Darmwand ist eingeklemmt; Passage oft erhalten, trotzdem Nekrosegefahr."}
  ],
  quiz:[
    {q:"55-jähriger Mann, kleine Leistenhernie, keine Beschwerden. Welche Option ist leitliniengerecht?",o:["Sofortige Operation","Abwarten nach Aufklärung","Bruchband dauerhaft","Nur Ultraschallkontrollen alle 3 Monate"],c:1,e:"Bei Männern ohne oder mit geringen Beschwerden ist watchful waiting eine Option."},
    {q:"Rezidiv nach TAPP. Welcher Zugang bietet sich an?",o:["Erneut TAPP","TEP","Lichtenstein","Shouldice"],c:2,e:"Nach laparoendoskopischer Voroperation operiert man durch unvernarbtes Gewebe, also offen von vorn."}
  ]
});

fill("k","narbenhernie",{
  syn:["Inzisionalhernie","Bauchwandhernie"],
  s:{
    kurz:`<ul>
      <li>Häufige Spätfolge nach Bauchschnitt, besonders nach medianer Laparotomie.</li>
      <li><b>Kleine Hernie ohne Beschwerden:</b> Abwarten ist vertretbar.</li>
      <li>Vor der Operation <b>optimieren</b>: Rauchstopp, Gewichtsabnahme, Blutzucker einstellen.</li>
      <li><b>Netz statt Naht</b>, bevorzugt in <b>retromuskulärer</b> Lage (Sublay). Die Faszienlücke wird verschlossen, nicht nur mit Netz überbrückt.</li>
      <li>Große, komplexe Hernien gehören in erfahrene Hände.</li>
    </ul>`,
    definition:`<p>Eine Narbenhernie ist eine Hernie im Bereich einer früheren Operationswunde, einschließlich der Rezidive nach Hernienreparation. Nach medianer Laparotomie entwickelt etwa jeder achte Patient innerhalb von zwei Jahren eine Narbenhernie; die Angaben schwanken je nach Studie stark.</p>`,
    anatomie:`<ul>
      <li>Die vordere Bauchwand besteht aus den beiden Rektusmuskeln in ihrer Scheide und den drei seitlichen Muskeln (M. obliquus externus, internus, transversus abdominis).</li>
      <li>In der Mitte treffen sich die Aponeurosen in der <b>Linea alba</b>, die kaum durchblutet ist und deshalb schlechter heilt.</li>
      <li><b>Retromuskulärer Raum:</b> zwischen Rektusmuskel und hinterem Blatt der Rektusscheide. Hier liegt das Netz bei der Sublay-Technik gut geschützt und durchblutet.</li>
    </ul>`,
    entstehung:`<ol>
      <li>Nach dem Faszienverschluss heilt die Wunde in den ersten Wochen; in dieser Zeit hält vor allem die Naht.</li>
      <li>Wird die Faszie zu locker, mit zu großen Stichen oder unter zu viel Spannung genäht, schneiden die Fäden durch das Gewebe.</li>
      <li>Wundinfektion, Rauchen, Übergewicht, Diabetes, Steroide und Mangelernährung stören die Heilung zusätzlich.</li>
      <li>Es bleibt eine kleine Lücke. Der Druck im Bauch weitet sie über die Zeit.</li>
      <li>Die seitlichen Muskeln ziehen die Ränder auseinander, die Rektusmuskeln weichen zur Seite: Die Hernie wird größer und die Bauchwand verliert an Funktion.</li>
    </ol>`,
    klinik:`<ul>
      <li>Vorwölbung an der Narbe, oft mit Ziehen oder Druck; manchmal Probleme beim Stuhlgang oder Völlegefühl.</li>
      <li>Große Hernien mit „Loss of Domain“: Ein großer Teil des Darms liegt dauerhaft außerhalb der Bauchhöhle.</li>
      <li><b>Inkarzeration:</b> schmerzhaft, nicht reponierbar, eventuell Ileus.</li>
    </ul>`,
    diagnostik:`<ol>
      <li>Untersuchung im Stehen und Liegen, mit Pressen.</li>
      <li><b>CT</b>, wenn die Untersuchung keine Klarheit bringt oder vor einer größeren Operation (Größe der Lücke, Lage, Verhältnis von Bruchsack zu Bauchhöhle). Alternativ Ultraschall oder MRT mit Pressen.</li>
    </ol>`,
    klassifikation:`<p><b>EHS-Klassifikation</b> nach Lage (median M1–M5, lateral L1–L4) und Breite der Lücke (W1–W3). Siehe Scores.</p>`,
    therapie:`<p><b>Abwarten:</b> vertretbar bei reponierbaren Hernien mit geringem Risiko. Bei Beschwerden, die die Lebensqualität einschränken, wird nach gemeinsamer Entscheidung operiert.</p>
      <p><b>Vorbereiten:</b> Rauchstopp, Gewichtsabnahme bei hohem BMI, gute Blutzuckereinstellung, Lungenfunktion verbessern.</p>
      <p><b>Operativ:</b></p>
      <ul>
        <li><b>Netz statt alleiniger Naht.</b></li>
        <li>Bevorzugt <b>retromuskuläre</b> Netzlage (Sublay).</li>
        <li>Die <b>Faszienlücke verschließen</b>; das Netz nicht nur als Brücke über die Lücke spannen.</li>
        <li>Offen, laparoskopisch oder robotisch – je nach Patient, Hernie und Erfahrung.</li>
        <li>Bei großen Lücken Techniken zur Bauchwandrekonstruktion, zum Beispiel eine Komponentenseparation. Die CT kann nicht sicher vorhersagen, ob man ohne sie auskommt.</li>
      </ul>`,
    komplikationen:`<ul>
      <li><b>Der Hernie:</b> Inkarzeration, Ileus, Hautschäden über großen Hernien.</li>
      <li><b>Der Operation:</b> Serom, Hämatom, Wundinfektion, Netzinfektion, Darmverletzung, Rezidiv, chronische Schmerzen. Bei großen Hernien ein Anstieg des Drucks im Bauch nach dem Verschluss (abdominelles Kompartment).</li>
    </ul>`,
    nachsorge:`<ul>
      <li>Frühe Mobilisation; Bauchbinde nach Hausstandard.</li>
      <li>Bei Rötung, Fieber oder Flüssigkeit an der Wunde an eine Netzinfektion denken.</li>
    </ul>`,
    stimmt:
      H.stimmt("Ein großes Netz über die Lücke reicht, verschließen muss man nicht","stimmt nicht","Die Lücke soll verschlossen und nicht nur mit Netz überbrückt werden. Das senkt Rezidive und Serome.")+
      H.stimmt("Raucher operiert man genauso","besser nicht","Rauchen erhöht Wundkomplikationen und Rezidive. Vor geplanten Operationen ist ein Rauchstopp eine der wichtigsten Vorbereitungen."),
    pruefung:`<ul>
      <li>Was sind die Risikofaktoren einer Narbenhernie?</li>
      <li>Onlay, Sublay, IPOM – wo liegt das Netz jeweils?</li>
      <li>Was bedeutet Loss of Domain, und was ist die Gefahr beim Verschluss?</li>
      <li>Wie verhindert man Narbenhernien beim Bauchdeckenverschluss? (Kleine Stiche, kleine Abstände.)</li>
    </ul>`,
    leitlinie:HINWEIS_INTERNATIONAL+
      H.rec("S","Netzbasierte Reparation statt alleiniger Naht.","EHS 2023")+
      H.rec("S","Retromuskuläre Netzlage.","EHS 2023")+
      H.rec("S","Faszienlücke verschließen, nicht mit Netz überbrücken.","EHS 2023")+
      H.recBundle("Weitere Empfehlungen (gebündelt)",[
        "CT bei unklarem Befund; Ultraschall oder MRT mit Pressen als Alternative (schwach).",
        "CT sagt nicht sicher voraus, ob ohne Komponentenseparation verschlossen werden kann (schwach).",
        "Gute klinische Praxis: Rauchstopp, Gewichtsabnahme, Blutzuckereinstellung vor der Operation.",
        "Gute klinische Praxis: Abwarten bei reponierbarer Hernie mit geringem Risiko vertretbar.",
        "Gute klinische Praxis: Zugang offen oder minimalinvasiv je nach Patient, Hernie und Erfahrung."
      ])
  },
  sources:[src("ehsNarbe"), src("ehsNotfall")],
  links:[["score","ehs"],["notfall","inkarzeration"],["notfall","platzbauch"],["notfall","acs"]],
  cards:[
    {q:"Bevorzugte Netzlage bei Narbenhernie laut EHS?",a:"Retromuskulär (Sublay)."},
    {q:"Narbenhernie: Lücke überbrücken oder verschließen?",a:"Verschließen; nicht nur mit Netz überbrücken."},
    {q:"Drei Dinge zur Vorbereitung vor geplanter Narbenhernien-OP?",a:"Rauchstopp, Gewichtsabnahme bei hohem BMI, Blutzucker einstellen."}
  ],
  quiz:[{q:"Wo liegt das Netz bei der Sublay-Technik?",o:["Auf der Faszie unter der Haut","Zwischen Rektusmuskel und hinterem Blatt der Rektusscheide","In der Bauchhöhle auf dem Darm","Im Bruchsack"],c:1,e:"Sublay = retromuskulär, gut geschützt und durchblutet."}]
});

fill("op","lichtenstein",{
  s:{
    indikation:`<ul>
      <li>Primäre Leistenhernie, besonders wenn keine Vollnarkose erfolgen soll (Operation in örtlicher Betäubung möglich).</li>
      <li>Rezidiv nach laparoendoskopischer Operation.</li>
      <li>Weniger geeignet: beidseitige Hernien, Rezidiv nach offener Operation, Frauen (Femoralhernie wird von vorn nicht sicher gesehen).</li>
    </ul>`,
    aufklaerung:`<ul>
      <li><b>Typisch:</b> Hämatom, Schwellung von Hoden oder Leiste, Serom, Wundinfektion.</li>
      <li><b>Schwer:</b> chronischer Leistenschmerz, Taubheit an Leiste, Hoden oder Oberschenkel, Hodenatrophie durch Schädigung der Gefäße, Verletzung des Samenleiters, Netzinfektion, Rezidiv.</li>
    </ul>`,
    lagerung:`<ul>
      <li>Rückenlage. Örtliche Betäubung, Regionalanästhesie oder Vollnarkose.</li>
      <li>Schnitt in der Leiste parallel zum Leistenband.</li>
    </ul>`,
    schritte:`<ol>
      <li>Haut und Subkutis durchtrennen, Aponeurose des M. obliquus externus in Faserrichtung bis zum äußeren Leistenring spalten. Dabei den <b>N. ilioinguinalis</b> schonen, der direkt darunter liegt.</li>
      <li>Samenstrang anschlingen und von der Hinterwand lösen.</li>
      <li>Bruchsack aufsuchen: Indirekte Bruchsäcke liegen im Samenstrang und werden ausgelöst und versenkt oder abgetragen; direkte Bruchsäcke werden eingestülpt.</li>
      <li><b>Alle drei Nerven darstellen</b> und schonen; ist ein Nerv im Weg und gefährdet, gezielt durchtrennen statt quetschen.</li>
      <li>Netz zuschneiden und auf die Hinterwand legen. Unten am Leistenband fortlaufend annähen, beginnend am Tuberculum pubicum mit Überlappung.</li>
      <li>Netz lateral schlitzen, die beiden Enden um den Samenstrang legen und miteinander vernähen. So entsteht ein neuer innerer Ring.</li>
      <li>Netz kranial spannungsfrei an der Internusaponeurose fixieren; dabei den N. iliohypogastricus nicht einnähen.</li>
      <li>Externusaponeurose über dem Samenstrang verschließen, Hautnaht.</li>
    </ol>`,
    kritisch:`<ul>
      <li><b>Nerven:</b> N. ilioinguinalis (auf dem Samenstrang), N. iliohypogastricus (kranial unter der Externusaponeurose), R. genitalis des N. genitofemoralis (im Samenstrang). Eingenähte oder gequetschte Nerven sind die Hauptursache chronischer Schmerzen.</li>
      <li><b>Samenleiter und Hodengefäße</b> im Samenstrang.</li>
      <li><b>Femoralgefäße</b> unter dem Leistenband: Nicht zu tief stechen.</li>
      <li><b>Blase</b> bei medialen Hernien (Gleithernie).</li>
    </ul>`,
    komplikationen:`<ul>
      <li><b>Hämatom:</b> meist konservativ; bei großem oder zunehmendem Hämatom Revision.</li>
      <li><b>Chronischer Schmerz:</b> Schmerztherapie, Infiltration; bei anhaltenden Nervenschmerzen eventuell gezielte Neurektomie in einem erfahrenen Zentrum.</li>
      <li><b>Netzinfektion:</b> Antibiotika, Spülung; manchmal muss das Netz entfernt werden.</li>
    </ul>`,
    nachbehandlung:`<ul>
      <li>Meist ambulant oder kurzstationär. Belastung nach Beschwerden.</li>
      <li>Harnverhalt beachten, besonders nach Spinalanästhesie.</li>
    </ul>`,
    pruefung:`<ul>
      <li>Welche Nerven müssen Sie darstellen, und wo liegen sie?</li>
      <li>Wie bilden Sie den neuen inneren Leistenring?</li>
      <li>Warum nicht zu tief am Leistenband stechen?</li>
    </ul>`
  },
  sources:[src("herniasurge23"), src("herniasurge"), src("herniasurgeDE"),
    {t:"Studie: Lichtenstein IL, Shulman AG, Amid PK, Montllor MM. The tension-free hernioplasty. Am J Surg 1989;157:188–193",u:"https://pubmed.ncbi.nlm.nih.gov/2916733/"}],
  links:[["k","leistenhernie"],["op","tapp"],["op","tep"]],
  cards:[{q:"Lichtenstein: Wo beginnt die fortlaufende Naht des Netzes am Leistenband?",a:"Am Tuberculum pubicum, mit Überlappung."}]
});

fill("op","tapp",{
  s:{
    indikation:`<ul>
      <li>Primäre einseitige Leistenhernie (bei Erfahrung bevorzugt), beidseitige Hernien, Frauen, Femoralhernien, Rezidiv nach offener Operation.</li>
      <li>Vorteil von TAPP gegenüber TEP: Man sieht in die Bauchhöhle, zum Beispiel bei Inkarzeration oder unklarem Befund.</li>
      <li>Vorsicht: frühere Operationen im Unterbauch mit Verwachsungen, Vollnarkose nicht möglich.</li>
    </ul>`,
    aufklaerung:`<ul>
      <li><b>Typisch:</b> Serom (oft harmlos), Hämatom, Schmerzen an den Trokarstellen, Harnverhalt.</li>
      <li><b>Schwer:</b> Verletzung von Darm, Blase oder großen Gefäßen, Darmverschluss durch Verwachsungen am Peritonealverschluss oder Trokarhernie, chronischer Schmerz, Hodenatrophie, Rezidiv, Wechsel auf offene Operation.</li>
    </ul>`,
    lagerung:`<ul>
      <li>Rückenlage, beide Arme angelagert, leichte Kopftieflage. Blase vorher entleeren.</li>
      <li>Trokare: Optik am Nabel, zwei Arbeitstrokare seitlich in Höhe des Nabels.</li>
    </ul>`,
    schritte:`<ol>
      <li>Diagnostische Laparoskopie, beide Seiten anschauen: Lage der Lücke (lateral, medial, femoral).</li>
      <li>Peritoneum oberhalb der Bruchpforte quer einschneiden, von der Spina iliaca anterior superior bis zum Lig. umbilicale mediale.</li>
      <li>Präperitonealen Raum präparieren: medial der Retzius-Raum bis zum Schambein, lateral der Bogart-Raum.</li>
      <li>Bruchsack zurückziehen; bei indirekter Hernie vom Samenstrang lösen (Parietalisierung von Ductus deferens und Hodengefäßen).</li>
      <li>Netz von mindestens etwa 10 × 15 cm einlegen, das alle Bruchpforten des Myopectineal-Orifiziums deckt.</li>
      <li>Fixierung je nach Hernie und Hausstandard; bei großen direkten Hernien wird eher fixiert.</li>
      <li>Peritoneum vollständig verschließen (Naht), damit kein Darm an das Netz oder in eine Lücke gelangt.</li>
    </ol>`,
    kritisch:`<ul>
      <li><b>Triangle of Doom:</b> zwischen Ductus deferens (medial) und Hodengefäßen (lateral). Darunter liegen die A. und V. iliaca externa. Hier nicht präparieren und nicht fixieren.</li>
      <li><b>Triangle of Pain:</b> lateral der Hodengefäße, unter dem Tractus iliopubicus. Hier laufen N. cutaneus femoris lateralis und N. genitofemoralis. Nicht fixieren.</li>
      <li><b>Corona mortis:</b> Gefäßverbindung zwischen A. epigastrica inferior/A. iliaca externa und A. obturatoria über das Schambein. Blutet stark bei Verletzung.</li>
      <li><b>Epigastrische Gefäße</b> und <b>Blase</b> im Retzius-Raum.</li>
    </ul>`,
    komplikationen:`<ul>
      <li><b>Serom:</b> meist abwarten, es bildet sich zurück.</li>
      <li><b>Blutung</b> aus epigastrischen Gefäßen oder Corona mortis: Druck, Clip, ggf. Konversion.</li>
      <li><b>Darmverletzung:</b> sofort versorgen; unbemerkte Verletzungen zeigen sich als Peritonitis.</li>
      <li><b>Ileus</b> durch Lücke im Peritoneum oder Trokarhernie: Revision.</li>
    </ul>`,
    nachbehandlung:`<ul>
      <li>Belastung nach Beschwerden, meist rasche Rückkehr zum Alltag.</li>
      <li>Wasserlassen kontrollieren.</li>
    </ul>`,
    pruefung:`<ul>
      <li>Was begrenzt das Triangle of Doom, und was liegt darunter?</li>
      <li>Was ist die Corona mortis?</li>
      <li>Unterschied TAPP und TEP?</li>
    </ul>`
  },
  sources:[src("herniasurge23"), src("herniasurge"), src("herniasurgeDE")],
  links:[["k","leistenhernie"],["op","tep"],["op","lichtenstein"]],
  cards:[
    {q:"Triangle of Doom – Grenzen und Gefahr?",a:"Zwischen Ductus deferens und Hodengefäßen; darunter A./V. iliaca externa."},
    {q:"Triangle of Pain – was liegt dort?",a:"N. cutaneus femoris lateralis und N. genitofemoralis, lateral der Hodengefäße unter dem Tractus iliopubicus."},
    {q:"Corona mortis?",a:"Gefäßverbindung zur A. obturatoria über dem Schambein; starke Blutung bei Verletzung."}
  ],
  quiz:[{q:"Wo darf bei TAPP/TEP nicht fixiert werden?",o:["Am Cooper-Ligament","Im Triangle of Doom","Am Schambein medial","An der Rektusmuskulatur"],c:1,e:"Im Triangle of Doom liegen die Iliakalgefäße; dort wird weder präpariert noch fixiert."}]
});

fill("op","tep",{
  s:{
    indikation:`<ul>
      <li>Wie TAPP: primäre einseitige und beidseitige Leistenhernien, Frauen, Femoralhernien, Rezidiv nach offener Operation.</li>
      <li>Die Bauchhöhle wird nicht eröffnet; deshalb kein Peritonealverschluss nötig.</li>
      <li>Weniger geeignet: frühere Operationen im präperitonealen Raum (z. B. Prostatektomie), sehr große Skrotalhernien, Inkarzeration (dann eher TAPP oder offen).</li>
    </ul>`,
    aufklaerung:`<p>Wie TAPP. Zusätzlich: Ein Riss im Peritoneum kann den Raum durch Gas verkleinern und einen Wechsel auf TAPP oder offen nötig machen.</p>`,
    lagerung:`<ul>
      <li>Rückenlage, Arme angelagert, leichte Kopftieflage, Blase entleeren.</li>
      <li>Zugang unterhalb des Nabels zur Rektusscheide, dann in den Raum hinter dem Rektusmuskel. Trokare in der Mittellinie zwischen Nabel und Schambein.</li>
    </ul>`,
    schritte:`<ol>
      <li>Vorderes Blatt der Rektusscheide eröffnen, Rektusmuskel zur Seite halten, Raum hinter dem Muskel stumpf oder mit Ballon aufdehnen.</li>
      <li>Retzius-Raum bis zum Schambein und Cooper-Ligament darstellen.</li>
      <li>Lateral den Raum zur Spina iliaca anterior superior hin öffnen.</li>
      <li>Bruchsack zurückziehen, Samenstrangstrukturen parietalisieren.</li>
      <li>Netz einlegen, das alle Bruchpforten deckt; Fixierung nach Hernie und Hausstandard.</li>
      <li>Gas unter Sicht ablassen, damit das Netz flach liegen bleibt.</li>
    </ol>`,
    kritisch:`<p>Dieselben Gefahrenzonen wie bei TAPP: Triangle of Doom, Triangle of Pain, Corona mortis, epigastrische Gefäße, Blase.</p>`,
    komplikationen:`<p>Wie TAPP; Darmverletzungen und Lücken im Peritoneum sind seltener, weil die Bauchhöhle nicht eröffnet wird.</p>`,
    nachbehandlung:`<p>Wie TAPP.</p>`,
    pruefung:`<ul>
      <li>Welcher Raum wird bei TEP genutzt?</li>
      <li>Wann ist TAPP besser geeignet als TEP?</li>
    </ul>`
  },
  sources:[src("herniasurge23"), src("herniasurge"), src("herniasurgeDE")],
  links:[["k","leistenhernie"],["op","tapp"],["op","lichtenstein"]],
  cards:[{q:"TEP vs. TAPP – Hauptunterschied?",a:"TEP bleibt komplett außerhalb der Bauchhöhle; TAPP eröffnet das Peritoneum und muss es wieder verschließen."}]
});

fill("score","ehs",{
  title:"EHS-Hernienklassifikation",
  s:{
    kurz:`<p>Einheitliche Beschreibung von Hernien der European Hernia Society, für Leistenhernien und für Bauchwand- und Narbenhernien. Wichtig für OP-Bericht, Planung und Register.</p>`,
    erklaerung:`<p><b>Leistenhernie:</b> P (primär) oder R (Rezidiv); Lage L (lateral), M (medial), F (femoral); Größe der Bruchpforte 0 (keine Hernie), 1 (bis 1,5 cm, etwa eine Fingerkuppe), 2 (1,5–3 cm), 3 (über 3 cm), x (nicht untersucht).</p>
      <p>Mit dem Rechner unten wird der Code für eine Leistenhernie zusammengestellt, zum Beispiel <b>P-L2</b>.</p>`,
    tabelle:`<p><b>Narbenhernie – Lage:</b></p>`+
      H.tbl(["Code","Lage"],[
        ["M1","Subxiphoidal (bis 3 cm unter dem Xiphoid)"],["M2","Epigastrisch"],["M3","Umbilikal (3 cm um den Nabel)"],
        ["M4","Infraumbilikal"],["M5","Suprapubisch (bis 3 cm über dem Schambein)"],
        ["L1","Subkostal"],["L2","Flanke"],["L3","Iliakal"],["L4","Lumbal"]
      ])+
      `<p><b>Narbenhernie – Breite der Lücke:</b> W1 unter 4 cm, W2 4–10 cm, W3 über 10 cm. Zusätzlich wird angegeben, ob es ein Rezidiv ist.</p>`,
    pruefung:`<p>Typische Frage: Was bedeutet P-M3? <b>Primäre mediale (direkte) Leistenhernie mit Bruchpforte über 3 cm.</b></p>`
  },
  calc:{items:[
    {id:"art",label:"Art",type:"select",opts:[["Primär (P)","P"],["Rezidiv (R)","R"]]},
    {id:"lage",label:"Lage der Bruchpforte",type:"select",opts:[["Lateral – indirekt (L)","L"],["Medial – direkt (M)","M"],["Femoral (F)","F"]]},
    {id:"gr",label:"Größe der Bruchpforte",type:"select",opts:[["1 – bis 1,5 cm","1"],["2 – 1,5 bis 3 cm","2"],["3 – über 3 cm","3"],["x – nicht untersucht","x"]]}
  ],
  compute:(v)=>`${v.art}-${v.lage}${v.gr}`,
  show:r=>r,
  interpret:r=>{const l={L:"laterale (indirekte)",M:"mediale (direkte)",F:"femorale"}[r[2]];return `${r[0]==="P"?"Primäre":"Rezidivierende"} ${l} Leistenhernie`;}},
  sources:[
    {t:"Studie: Miserez M et al. The European hernia society groin hernia classification: simple and easy to remember. Hernia 2007;11:113–116",u:"https://pubmed.ncbi.nlm.nih.gov/17353992/"},
    {t:"Studie: Muysoms FE et al. Classification of primary and incisional abdominal wall hernias. Hernia 2009;13:407–414",u:"https://pubmed.ncbi.nlm.nih.gov/19495920/"}],
  links:[["k","leistenhernie"],["k","narbenhernie"]],
  cards:[{q:"EHS Narbenhernie W2?",a:"Breite der Lücke 4–10 cm."},{q:"EHS Leiste: Was heißt R-F1?",a:"Rezidiv, femorale Hernie, Bruchpforte bis 1,5 cm."}]
});
