// Inhaltsblock 1: Cholezystolithiasis und Cholezystitis, Cholezystektomie, Tokyo-Kriterien
fill("k","cholezystolithiasis",{
  s:{
    kurz:`<ul>
      <li><b>Steine ohne Beschwerden:</b> in der Regel keine Operation. Ausnahmen sind Porzellangallenblase, Steine über 3 cm und Polypen ab 1 cm.</li>
      <li><b>Gallenkolik</b> (typischer Schmerz im rechten Oberbauch): Indikation zur <b>laparoskopischen Cholezystektomie</b>.</li>
      <li><b>Akute Cholezystitis:</b> frühe laparoskopische Cholezystektomie, möglichst <b>innerhalb von 24 Stunden</b> nach Aufnahme. Bei sehr hohem OP-Risiko ist eine perkutane Drainage der Gallenblase möglich.</li>
      <li><b>Antibiotika</b> sofort bei Sepsis, Cholangitis, Abszess oder Perforation.</li>
      <li>Erste Bildgebung ist die <b>Sonografie</b>. Bei Verdacht auf Gangsteine das Risiko einschätzen; Leberwerte, Bilirubin und Lipase gehören dazu.</li>
    </ul>`,
    definition:`<ul>
      <li><b>Cholezystolithiasis:</b> Steine in der Gallenblase. Etwa 15–20 % der Bevölkerung in Deutschland haben Gallensteine, die meisten ohne Beschwerden.</li>
      <li><b>Gallenkolik:</b> Schmerz durch eine vorübergehende Verlegung des Gallenblasenausgangs.</li>
      <li><b>Akute Cholezystitis:</b> Entzündung der Gallenblasenwand, meist weil ein Stein den Ausgang dauerhaft verschließt.</li>
    </ul>
    <p>Risikofaktoren sind unter anderem weibliches Geschlecht, höheres Alter, Übergewicht, eine rasche Gewichtsabnahme, Schwangerschaft und eine familiäre Belastung.</p>`,
    anatomie:`<ul>
      <li>Die Gallenblase liegt im Gallenblasenbett an der Unterseite der Leber. Ihr Ausgang (Infundibulum, Hartmann-Tasche) geht in den <b>Ductus cysticus</b> über, der in den Ductus hepaticus communis mündet. Ab da heißt der Gang <b>Ductus choledochus</b>.</li>
      <li>Die <b>A. cystica</b> entspringt meist aus der rechten Leberarterie und läuft im <b>Calot-Dreieck</b>. Dieses wird begrenzt vom Ductus cysticus, dem Ductus hepaticus communis und dem Leberrand.</li>
      <li>Varianten der Gänge und Gefäße sind häufig, zum Beispiel ein tiefer Zusammenfluss, eine rechte Leberarterie aus der A. mesenterica superior oder kleine Gallengänge direkt aus dem Gallenblasenbett. Das ist der Grund für die Critical View of Safety.</li>
    </ul>`,
    entstehung:`<p><b>Wie Cholesterinsteine entstehen:</b></p>
      <ol>
        <li>Cholesterin ist in der Galle nur gelöst, solange genug Gallensäuren und Phospholipide da sind.</li>
        <li>Überwiegt Cholesterin (z. B. bei Übergewicht oder rascher Gewichtsabnahme), wird die Galle <b>übersättigt</b>.</li>
        <li>Es bilden sich Kristalle. Eine träge entleerende Gallenblase (z. B. in der Schwangerschaft oder beim Fasten) gibt ihnen Zeit zu wachsen.</li>
        <li>Aus Kristallen und Schleim entsteht Sludge, daraus Steine.</li>
      </ol>
      <p>Pigmentsteine aus Bilirubin sind seltener, zum Beispiel bei Hämolyse.</p>
      <p><b>Von der Kolik zur Cholezystitis:</b></p>
      <ol>
        <li>Ein Stein klemmt sich im Ausgang ein. Die Gallenblase zieht sich gegen das Hindernis zusammen: <b>Kolik</b>.</li>
        <li>Löst er sich nicht, staut sich die Galle. Der Druck steigt, die Wand wird chemisch gereizt und schlechter durchblutet.</li>
        <li>Es folgt eine <b>Entzündung</b>, später oft eine bakterielle Besiedlung.</li>
        <li>Unbehandelt drohen Gangrän, Empyem, Perforation mit Abszess oder galliger Peritonitis.</li>
      </ol>`,
    klinik:`<ul>
      <li><b>Gallenkolik:</b> starker Schmerz im rechten Oberbauch oder Epigastrium, oft nach fettem Essen. Er hält meist länger als 15 Minuten an und kann in die rechte Schulter ausstrahlen. Übelkeit und Erbrechen sind häufig.</li>
      <li><b>Akute Cholezystitis:</b> anhaltender Schmerz, Fieber, Druckschmerz im rechten Oberbauch. <b>Murphy-Zeichen:</b> Der Patient bricht die tiefe Einatmung ab, wenn man unter dem rechten Rippenbogen tastet.</li>
      <li><b>Hinweise auf Komplikationen:</b> Gelbsucht (Gangstein, Mirizzi-Syndrom), Schüttelfrost und Fieber (Cholangitis), gürtelförmiger Schmerz (biliäre Pankreatitis).</li>
      <li>Unspezifische Oberbauchbeschwerden wie Blähungen oder Völlegefühl sind keine typischen Gallensteinbeschwerden.</li>
    </ul>`,
    diagnostik:`<ol>
      <li><b>Anamnese und Untersuchung</b> (Murphy-Zeichen, Ikterus, Fieber).</li>
      <li><b>Labor:</b> Blutbild, CRP, Bilirubin, γ-GT, AP, ALT/AST, Lipase, Gerinnung.</li>
      <li><b>Sonografie</b> als Methode der Wahl. Cholezystitis-Zeichen sind eine verdickte, geschichtete Wand, Flüssigkeit um die Gallenblase und ein sonografisches Murphy-Zeichen. Den Gallengang immer mit beurteilen.</li>
      <li><b>Verdacht auf Gangsteine:</b> Wahrscheinlichkeit nach Labor und Sonografie einschätzen.
        <ul>
          <li>Hohe Wahrscheinlichkeit: direkt therapeutische ERC.</li>
          <li>Mittlere Wahrscheinlichkeit: zuerst Endosonografie oder MRCP, dann über die ERC entscheiden.</li>
          <li>Niedrige Wahrscheinlichkeit: keine diagnostische ERC.</li>
        </ul></li>
      <li><b>CT</b> nur bei unklarem Befund oder Verdacht auf Komplikationen.</li>
    </ol>`,
    klassifikation:`<p>Die akute Cholezystitis wird nach den <b>Tokyo-Kriterien (TG18)</b> diagnostiziert und in drei Schweregrade eingeteilt. Rechner siehe Scores.</p>`,
    therapie:`<p><b>Asymptomatische Steine:</b> in der Regel keine Cholezystektomie. Eine Operation wird empfohlen bei Porzellangallenblase, bei Polypen ab 1 cm und erwogen bei Steinen über 3 cm.</p>
      <p><b>Symptomatische Steine:</b> laparoskopische Cholezystektomie. Eine medikamentöse Auflösung oder Zertrümmerung der Steine spielt wegen hoher Rückfallraten praktisch keine Rolle.</p>
      <p><b>Akute Cholezystitis:</b></p>
      <ul>
        <li>Frühe laparoskopische Cholezystektomie, möglichst innerhalb von 24 Stunden nach Aufnahme.</li>
        <li>Antibiotika sofort bei Sepsis, Cholangitis, Abszess oder Perforation. Für die unkomplizierte Cholezystitis gibt es keinen sicheren Beleg für Antibiotika.</li>
        <li>Patienten mit sehr hohem OP-Risiko: <b>perkutane Cholezystostomie</b> (Drainage der Gallenblase) als Brücke oder endgültige Lösung.</li>
      </ul>
      <p><b>Gallenblasen- und Gangsteine zugleich:</b> Therapiesplitting, also ERC mit Papillotomie und Steinextraktion vor oder während der Operation. Nach erfolgreicher Gangsanierung folgt die Cholezystektomie innerhalb von 72 Stunden.</p>
      <p><b>Biliäre Pankreatitis:</b> Bei Cholestase oder Cholangitis so schnell wie möglich ERC mit Papillotomie. Bei leichter Verlaufsform ohne Gangstein Cholezystektomie so früh wie möglich.</p>
      <p><b>Schwangerschaft:</b> Die laparoskopische Cholezystektomie ist in jedem Trimenon möglich, wenn sie dringlich ist.</p>`,
    komplikationen:`<ul>
      <li><b>Der Steine:</b> Cholezystitis, Empyem, Gangrän, Perforation, Choledocholithiasis, Cholangitis, biliäre Pankreatitis, Mirizzi-Syndrom, Gallensteinileus durch eine Fistel zum Darm, auf lange Sicht ein erhöhtes Risiko für ein Gallenblasenkarzinom.</li>
      <li><b>Der Operation:</b> Gallenleck aus dem Zystikusstumpf oder kleinen Gängen im Leberbett, Gallengangsverletzung, Blutung, Abszess, verlorene Steine im Bauch.</li>
    </ul>`,
    nachsorge:`<ul>
      <li>Meist rasche Entlassung. Eine besondere Diät nach der Operation ist nicht nötig.</li>
      <li><b>Histologie lesen:</b> Ein zufälliges Gallenblasenkarzinom im Stadium Tis oder T1a ist mit der Cholezystektomie ausreichend behandelt. Ab T1b wird bei kurativer Absicht onkologisch nachreseziert.</li>
      <li>Steigende Leberwerte, Gelbsucht oder Fieber nach der Operation sprechen für Gallenleck, Gangverletzung oder Reststein und müssen abgeklärt werden.</li>
    </ul>`,
    stimmt:
      H.stimmt("Bei Cholezystitis erst abkühlen lassen und nach 6 Wochen operieren","stimmt nicht","Die Leitlinie empfiehlt die frühe Operation innerhalb von 24 Stunden nach Aufnahme. Ein Aufschub ist nur bei Patienten mit hohem Risiko sinnvoll.")+
      H.stimmt("Jede Cholezystitis braucht Antibiotika","stimmt nicht","Antibiotika werden sofort bei Sepsis, Cholangitis, Abszess oder Perforation gegeben. Für die unkomplizierte Cholezystitis gibt es keinen sicheren Beleg.")+
      H.stimmt("Steine gefunden, also Gallenblase raus","stimmt nicht","Stumme Steine werden in der Regel nicht operiert, mit wenigen Ausnahmen wie Porzellangallenblase, Polypen ab 1 cm oder sehr großen Steinen.")+
      H.stimmt("Blähungen und Völlegefühl kommen von den Gallensteinen","meist nicht","Diese Beschwerden sind unspezifisch. Wird nur deshalb operiert, bleiben sie oft bestehen."),
    pruefung:`<p><b>Typische Fallen:</b></p>
      <ul>
        <li>Gangsteine vor der Operation nicht abgeklärt.</li>
        <li>Unspezifische Beschwerden als Indikation zur Operation genommen.</li>
        <li>Abklemmen ohne Critical View of Safety.</li>
      </ul>
      <p><b>Typische Fragen:</b></p>
      <ul>
        <li>Was ist die Charcot-Trias? (Fieber, Ikterus, Schmerz im rechten Oberbauch: Hinweis auf Cholangitis.) Und die Reynolds-Pentade? (Zusätzlich Schock und Bewusstseinsstörung.)</li>
        <li>Was ist das Courvoisier-Zeichen? (Prall tastbare, schmerzlose Gallenblase mit Ikterus: Verdacht auf einen Tumor, der den Gallengang verschließt, etwa ein Pankreaskopfkarzinom.)</li>
        <li>Was ist das Mirizzi-Syndrom? (Ein Stein im Zystikus oder im Gallenblasenhals drückt von außen auf den Ductus hepaticus communis.)</li>
        <li>Wann operieren Sie stumme Gallensteine?</li>
      </ul>`,
    leitlinie:
      H.unsicher("Die S3-Leitlinie stammt von 2018. Laut AWMF ist sie seit mehr als 5 Jahren nicht aktualisiert und wird überarbeitet. Die Empfehlungen gelten als Orientierung bis zur Neufassung.")+
      H.rec("A","Die transkutane Sonografie ist die Methode, um Gallenblasensteine nachzuweisen oder auszuschließen.","Empfehlung 5.2")+
      H.rec("A","Antibiotika sofort bei Sepsis, Cholangitis, Abszess oder Perforation.","Empfehlung 6.5")+
      H.rec("B","Bei akuter Cholezystitis Cholezystektomie innerhalb von 24 Stunden nach Aufnahme.","Empfehlung 6.17")+
      H.rec("B","Unkomplizierte symptomatische Steine mit typischem Gallenschmerz: Cholezystektomie.","Empfehlung 6.7")+
      H.rec("A","Bei Cholangitis ERC mit Papillotomie innerhalb von 24 Stunden nach Aufnahme.","Empfehlung 6.40")+
      H.recBundle("Weitere Empfehlungen (gebündelt)",[
        "Porzellangallenblase entfernen; Polypen ab 1 cm: Cholezystektomie; Steine über 3 cm: Cholezystektomie erwägen (B).",
        "Laparoskopische Cholezystektomie in Vier-Trokar-Technik (B).",
        "Gangsteine: hohe Wahrscheinlichkeit → therapeutische ERC (B); mittlere → Endosonografie oder MRCP (A); niedrige → keine diagnostische ERC (A).",
        "Nach endoskopischer Gangsanierung Cholezystektomie innerhalb von 72 Stunden (B).",
        "Hohes OP-Risiko: perkutane Cholezystostomie möglich (0).",
        "Zufälliges Karzinom Tis/T1a: Cholezystektomie reicht (A); ab T1b onkologische Nachresektion bei kurativer Absicht (A).",
        "Schwangerschaft: laparoskopische Cholezystektomie in jedem Trimenon möglich, wenn dringlich (0)."
      ])
  },
  sources:[src("galle"),
    {t:"Studie: Yokoe M et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholecystitis. J Hepatobiliary Pancreat Sci 2018;25:41–54",u:"https://pubmed.ncbi.nlm.nih.gov/29032636/"}],
  links:[["score","tokyo"],["op","cholezystektomie"],["k","choledocholithiasis"],["k","pankreatitis-akut"],["notfall","akutes-abdomen"]],
  cards:[
    {q:"Akute Cholezystitis: Zeitpunkt der Cholezystektomie laut S3-Leitlinie?",a:"Innerhalb von 24 Stunden nach Aufnahme (Empfehlungsgrad B)."},
    {q:"Wann werden asymptomatische Gallensteine operiert?",a:"Porzellangallenblase, Polypen ab 1 cm; erwägen bei Steinen über 3 cm."},
    {q:"Charcot-Trias?",a:"Fieber, Ikterus, Schmerz im rechten Oberbauch – Hinweis auf Cholangitis."},
    {q:"Gangsteine mit mittlerer Wahrscheinlichkeit – nächster Schritt?",a:"Endosonografie oder MRCP, danach Entscheidung über ERC."},
    {q:"Zufälliges Gallenblasenkarzinom T1b nach Cholezystektomie – Vorgehen?",a:"Onkologische Nachresektion bei kurativer Absicht."}
  ],
  quiz:[
    {q:"78-jährige Patientin mit schwerer Herzinsuffizienz und akuter Cholezystitis. Was ist eine leitliniengerechte Option?",o:["Perkutane Cholezystostomie","Abwarten ohne Therapie","Medikamentöse Steinauflösung","ERC mit Papillotomie"],c:0,e:"Bei hohem OP-Risiko kann die Gallenblase perkutan drainiert werden (Empfehlungsgrad 0)."},
    {q:"Welcher Befund spricht am stärksten für eine Cholangitis statt einer reinen Cholezystitis?",o:["Murphy-Zeichen","Fieber mit Ikterus","Steine in der Sonografie","Leukozytose"],c:1,e:"Fieber, Ikterus und Oberbauchschmerz (Charcot-Trias) weisen auf eine Cholangitis hin."}
  ]
});

fill("op","cholezystektomie",{
  s:{
    indikation:`<ul>
      <li><b>Indikationen:</b> symptomatische Cholezystolithiasis, akute Cholezystitis, nach biliärer Pankreatitis oder Gangsteinen, Porzellangallenblase, Polypen ab 1 cm.</li>
      <li><b>Standard:</b> laparoskopisch in Vier-Trokar-Technik.</li>
      <li><b>Vorsicht oder Alternative:</b> sehr hohes Narkoserisiko (dann perkutane Drainage erwägen), Verdacht auf Karzinom (dann onkologische Planung statt einfacher Cholezystektomie), schwere Zirrhose mit portaler Hypertension.</li>
    </ul>`,
    aufklaerung:`<ul>
      <li><b>Typisch:</b> Wundinfektion, Blutung, Schulterschmerz durch das Gas, Übelkeit.</li>
      <li><b>Selten und schwer:</b> Verletzung des Hauptgallengangs mit Folgeoperationen bis zur biliodigestiven Anastomose, Gallenleck, Verletzung von Darm, Leber oder Gefäßen, Wechsel auf den offenen Zugang.</li>
      <li>Reststeine im Gallengang, verlorene Steine im Bauch.</li>
      <li>Histologischer Zufallsbefund (Karzinom) mit möglicher Nachoperation.</li>
    </ul>`,
    lagerung:`<ul>
      <li>Rückenlage, oft in Beinspreizlage (französische Position) mit dem Operateur zwischen den Beinen; alternativ amerikanische Position mit dem Operateur links. Hausabhängig.</li>
      <li>Anti-Trendelenburg und Kippung nach links: Darm und Kolon fallen aus dem Weg.</li>
      <li><b>Trokare:</b> Optik am Nabel, Arbeitstrokar im Epigastrium, zwei weitere im rechten Oberbauch zum Halten der Gallenblase.</li>
    </ul>`,
    schritte:`<ol>
      <li>Gallenblasenfundus über die Leber nach kranial halten, Infundibulum nach lateral ziehen. So öffnet sich das Calot-Dreieck.</li>
      <li>Peritoneum über dem Calot-Dreieck vorn und hinten eröffnen.</li>
      <li>Das Dreieck frei präparieren, bis die <b>Critical View of Safety</b> erreicht ist.</li>
      <li>Ductus cysticus und A. cystica clippen und durchtrennen.</li>
      <li>Gallenblase retrograd aus dem Leberbett lösen, Blutstillung im Bett.</li>
      <li>Gallenblase im Bergebeutel entfernen.</li>
    </ol>`,
    kritisch:`<p><b>Critical View of Safety</b> – erst wenn alle drei Punkte erfüllt sind, wird abgeklemmt:</p>
      <ol>
        <li>Das Calot-Dreieck ist von Fett und Bindegewebe befreit.</li>
        <li>Das untere Drittel der Gallenblase ist vom Leberbett gelöst.</li>
        <li>Es gehen nur noch <b>zwei Strukturen</b> in die Gallenblase: Ductus cysticus und A. cystica.</li>
      </ol>
      <p><b>Wo kann man sich verletzen?</b></p>
      <ul>
        <li><b>Ductus choledochus/hepaticus communis:</b> Die klassische Verwechslung ist, den Hauptgang für den Zystikus zu halten. Das passiert vor allem bei starker Entzündung, zu starkem Zug nach kranial (der Gang wird geradegezogen) und bei Varianten.</li>
        <li><b>Rechte Leberarterie:</b> kann im Calot-Dreieck als Schlinge verlaufen und mit der A. cystica verwechselt werden.</li>
        <li><b>Leberbett:</b> kleine Gallengänge (Luschka-Gänge) können zum Gallenleck führen.</li>
        <li><b>Duodenum und Kolon:</b> Hitzeschäden durch Koagulation bei Verwachsungen.</li>
      </ul>
      <p><b>Ausweg, wenn die CVS nicht erreichbar ist:</b> eine subtotale Cholezystektomie, ein Wechsel auf den offenen Zugang oder eine intraoperative Cholangiografie. Abbrechen und Hilfe holen ist keine Schwäche.</p>`+
      H.unsicher("Die Rettungsstrategien bei unklarer Anatomie (subtotale Cholezystektomie, Bail-out) sind in der deutschen S3-Leitlinie von 2018 nicht ausführlich geregelt. Sie stammen vor allem aus internationalen Empfehlungen und der Praxis."),
    komplikationen:`<ul>
      <li><b>Gallenleck</b> (Zystikusstumpf, Luschka-Gang): Drainage, ERC mit Stent, damit die Galle den leichteren Weg in den Darm nimmt.</li>
      <li><b>Gallengangsverletzung:</b> Bei Bemerken während der OP Hilfe holen, möglichst Versorgung durch ein erfahrenes hepatobiliäres Team. Durchtrennungen brauchen meist eine Hepatikojejunostomie.</li>
      <li><b>Nachblutung</b> aus Leberbett oder A. cystica: Revision je nach Kreislauf.</li>
      <li><b>Reststein im Gang:</b> ERC.</li>
    </ul>`,
    nachbehandlung:`<ul>
      <li>Kostaufbau ab dem OP-Tag, frühe Mobilisation, meist rasche Entlassung.</li>
      <li>Kontrolle von Bilirubin und Leberwerten bei Beschwerden.</li>
      <li>Histologie nachverfolgen.</li>
    </ul>`,
    pruefung:`<ul>
      <li>Nennen Sie die drei Kriterien der Critical View of Safety.</li>
      <li>Wie wird das Calot-Dreieck begrenzt?</li>
      <li>Was tun Sie, wenn Sie die Anatomie nicht sicher darstellen können?</li>
      <li>Wie zeigt sich ein Gallenleck nach der Operation, und wie behandeln Sie es?</li>
    </ul>`
  },
  sources:[src("galle"),
    {t:"Studie: Strasberg SM, Hertl M, Soper NJ. An analysis of the problem of biliary injury during laparoscopic cholecystectomy. J Am Coll Surg 1995;180:101–125",u:"https://pubmed.ncbi.nlm.nih.gov/8000648/"}],
  links:[["k","cholezystolithiasis"],["score","tokyo"],["score","clavien"]],
  cards:[
    {q:"Critical View of Safety – drei Kriterien?",a:"1. Calot-Dreieck frei von Fett und Bindegewebe. 2. Unteres Drittel der Gallenblase vom Leberbett gelöst. 3. Nur zwei Strukturen ziehen zur Gallenblase."},
    {q:"Grenzen des Calot-Dreiecks?",a:"Ductus cysticus, Ductus hepaticus communis, Leberunterrand."}
  ],
  quiz:[{q:"Was ist kein Kriterium der Critical View of Safety?",o:["Calot-Dreieck frei präpariert","Unteres Drittel der Gallenblase vom Leberbett gelöst","Zwei Strukturen ziehen zur Gallenblase","Intraoperative Cholangiografie durchgeführt"],c:3,e:"Die Cholangiografie ist eine zusätzliche Option, aber kein Kriterium der CVS."}]
});

// Tokyo-Kriterien als Rechner (Schweregrad)
fill("score","tokyo",{
  syn:["TG18","Cholezystitis-Schweregrad"],
  s:{
    kurz:`<p>Die Tokyo Guidelines 2018 (TG18) legen fest, wann eine <b>akute Cholezystitis</b> vorliegt und wie schwer sie ist. Der Schweregrad hilft bei der Entscheidung: sofort operieren, später operieren oder zuerst drainieren.</p>`,
    erklaerung:`<p><b>Diagnose:</b></p>`+
      H.tbl(["Gruppe","Kriterien"],[
        ["A – lokal","Murphy-Zeichen; Schmerz, Druckschmerz oder Resistenz im rechten Oberbauch"],
        ["B – systemisch","Fieber; erhöhtes CRP; erhöhte Leukozyten"],
        ["C – Bildgebung","Typische Zeichen einer akuten Cholezystitis"]
      ])+
      `<p><b>Verdacht:</b> ein A-Kriterium plus ein B-Kriterium. <b>Gesichert:</b> zusätzlich C.</p>
      <p><b>Schweregrad:</b> Im Rechner unten alles ankreuzen, was zutrifft. Schon ein Organversagen bedeutet Grad III.</p>`+
      H.unsicher("Die deutsche S3-Leitlinie Gallensteine nennt TG18 nicht als verbindliche Einteilung. Die Tokyo-Kriterien sind international verbreitet und werden in Prüfungen gern gefragt."),
    tabelle:H.tbl(["Grad","Bedeutung"],[
      ["I – leicht","Weder Grad II noch Grad III"],
      ["II – mittel","Leukozyten über 18 000/µl, tastbare druckschmerzhafte Resistenz im rechten Oberbauch, Beschwerden länger als 72 Stunden oder ausgeprägte lokale Entzündung (Gangrän, Abszess, gallige Peritonitis, emphysematöse Cholezystitis)"],
      ["III – schwer","Versagen eines Organsystems: Kreislauf (Katecholamine nötig), Bewusstsein, Atmung (PaO₂/FiO₂ unter 300), Niere (Oligurie, Kreatinin über 2,0 mg/dl), Leber (INR über 1,5), Gerinnung (Thrombozyten unter 100 000/µl)"]
    ],true),
    pruefung:`<p>Ein Patient mit Cholezystitis braucht Noradrenalin, um den Blutdruck zu halten. Welcher Schweregrad? <b>Grad III</b>, weil ein Organsystem versagt.</p>`
  },
  calc:{items:[
    {id:"k",label:"Kreislauf: Katecholamine nötig",pts:100},
    {id:"b",label:"Bewusstseinsstörung",pts:100},
    {id:"a",label:"Atmung: PaO₂/FiO₂ unter 300",pts:100},
    {id:"n",label:"Niere: Oligurie oder Kreatinin über 2,0 mg/dl",pts:100},
    {id:"l",label:"Leber: INR über 1,5",pts:100},
    {id:"g",label:"Gerinnung: Thrombozyten unter 100 000/µl",pts:100},
    {id:"w",label:"Leukozyten über 18 000/µl",pts:10},
    {id:"r",label:"Tastbare druckschmerzhafte Resistenz im rechten Oberbauch",pts:10},
    {id:"d",label:"Beschwerden länger als 72 Stunden",pts:10},
    {id:"e",label:"Ausgeprägte lokale Entzündung (Gangrän, Abszess, gallige Peritonitis, emphysematös)",pts:10}
  ],
  show: p => p>=100?"Grad III – schwer":p>=10?"Grad II – mittel":"Grad I – leicht",
  interpret: p => "Nach TG18: "+(p>=100?"Organversagen: intensivmedizinische Stabilisierung, Gallenblase je nach Zustand drainieren oder in erfahrenem Zentrum operieren.":
                 p>=10?"Mittelschwer: frühe Cholezystektomie, wenn Patient und Team es erlauben; sonst Drainage.":
                 "Leicht: frühe laparoskopische Cholezystektomie.")},
  sources:[{t:"Studie: Yokoe M et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholecystitis. J Hepatobiliary Pancreat Sci 2018;25:41–54",u:"https://pubmed.ncbi.nlm.nih.gov/29032636/"}, src("galle")],
  links:[["k","cholezystolithiasis"],["op","cholezystektomie"]],
  cards:[{q:"Tokyo-Kriterien: Wann ist eine Cholezystitis gesichert?",a:"Ein lokales Zeichen (A) plus ein systemisches Zeichen (B) plus typische Bildgebung (C)."},
         {q:"Tokyo Grad II – nenne zwei Kriterien.",a:"Leukozyten über 18 000/µl, tastbare Resistenz, Dauer über 72 h, ausgeprägte lokale Entzündung."}],
  quiz:[{q:"Cholezystitis seit 4 Tagen, sonst stabil, keine Organdysfunktion. Tokyo-Grad?",o:["I","II","III","Keine Cholezystitis"],c:1,e:"Beschwerden länger als 72 Stunden sind ein Grad-II-Kriterium."}]
});
