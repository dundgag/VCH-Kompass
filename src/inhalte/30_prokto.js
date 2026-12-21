// Proktologie-Block: Hämorrhoiden, Analfissur, Analabszess/-fistel, Sinus pilonidalis, Analkarzinom, Goligher
fill("k","haemorrhoiden",{
  syn:["Hämorrhoiden","Goligher","Gummibandligatur","Longo"],
  s:{
    kurz:`<ul>
      <li>Hämorrhoiden sind <b>normale Gefäßpolster</b>. Krank sind sie erst, wenn sie vergrößert sind und Beschwerden machen (Hämorrhoidalleiden).</li>
      <li><b>Stadien nach Goligher</b> I–IV; die Beschwerden hängen aber nicht sicher vom Stadium ab.</li>
      <li><b>Ohne Beschwerden:</b> nicht invasiv behandeln. <b>Basis:</b> Ballaststoffe, nicht pressen.</li>
      <li><b>Grad II:</b> Gummibandligatur bevorzugt. <b>Grad III–IV</b> nach erfolgloser konservativer Therapie: Operation (Milligan-Morgan, Ferguson oder Parks – gleichwertig); zirkulärer Grad III: Stapler-Hämorrhoidopexie.</li>
      <li><b>Blutung</b> ab etwa 40 Jahren: endoskopisch abklären, um ein Karzinom nicht zu übersehen.</li>
    </ul>`,
    definition:`<ul>
      <li>Der <b>Plexus haemorrhoidalis superior</b> ist ein arteriovenöses Schwellkörpergewebe über der Linea dentata. Er hilft beim feinen Abdichten des Afters.</li>
      <li><b>Hämorrhoidalleiden:</b> Das Gewebe ist vergrößert und macht Beschwerden. Häufig in Industrieländern.</li>
      <li>Davon abzugrenzen ist die <b>perianale Venenthrombose</b> (schmerzhafter bläulicher Knoten am Analrand) – eine eigene Erkrankung.</li>
    </ul>`,
    anatomie:`<ul>
      <li>Die Polster liegen typischerweise bei <b>3, 7 und 11 Uhr</b> in Steinschnittlage, wo die Äste der A. rectalis superior ankommen.</li>
      <li><b>Oberhalb der Linea dentata</b>: Schleimhaut ohne somatische Schmerzfasern – Gummibandligatur und Sklerosierung sind dort kaum schmerzhaft.</li>
      <li><b>Unterhalb</b>: Anoderm mit vielen Schmerzfasern – dort darf nicht ligiert werden.</li>
    </ul>`,
    entstehung:`<ol>
      <li>Starkes Pressen, harter Stuhl und langes Sitzen auf der Toilette erhöhen den Druck im Polster.</li>
      <li>Das Blut staut sich, die Polster vergrößern sich.</li>
      <li>Das Bindegewebe, das die Polster an der Wand hält (Treitz-Muskel), lockert sich mit der Zeit.</li>
      <li>Die Polster rutschen tiefer: <b>Prolaps</b>. Mit zunehmendem Halt-Verlust fallen sie beim Pressen vor (Grad II), müssen zurückgeschoben werden (Grad III) oder bleiben draußen (Grad IV).</li>
      <li>Die dünne Schleimhaut über den gestauten Polstern verletzt sich leicht: <b>hellrote Blutung</b>.</li>
    </ol>`,
    klinik:`<ul><li>Hellrotes Blut auf dem Stuhl oder Papier, Juckreiz, Nässen, Prolaps, Fremdkörpergefühl.</li><li>Starke Schmerzen sprechen eher für Fissur, Thrombose oder Abszess.</li></ul>`,
    diagnostik:`<ol><li>Anamnese, Inspektion, rektale Untersuchung, <b>Proktoskopie</b> (Rektoskopie) – das genügt zur Diagnose.</li><li>Bei Blutung ab etwa 40 Jahren: Koloskopie, um andere Blutungsquellen auszuschließen.</li></ol>`,
    klassifikation:`<p>Einteilung nach <b>Goligher</b>, siehe Scores.</p>`,
    therapie:`<p><b>Konservativ:</b> Ballaststoffe oder Quellmittel (z. B. Flohsamen), Stuhlgewohnheiten anpassen, nicht pressen. Flavonoide sind in Deutschland nicht zugelassen.</p>
      <p><b>Interventionell:</b></p>
      <ul>
        <li><b>Gummibandligatur</b>: bevorzugt bei Grad II; möglich bei Grad I und III. Bei Grad II–III Alternative zur Operation: weniger Schmerzen, aber schlechtere Langzeitergebnisse als die Operation.</li>
        <li><b>Sklerosierung</b> mit Polidocanol bei Grad I–II möglich; auch unter Gerinnungshemmung.</li>
        <li>Infrarotkoagulation bei Blutung in frühen Stadien möglich.</li>
      </ul>
      <p><b>Operativ</b> (Grad III–IV, wenn konservativ erfolglos):</p>
      <ul>
        <li><b>Exzisionsverfahren</b>: Milligan-Morgan (offen), Ferguson (geschlossen), Parks – gleichwertig. Bevorzugt mit bipolarer Schere oder Ultraschallschere.</li>
        <li><b>Stapler-Hämorrhoidopexie (Longo)</b> bei zirkulärem Grad III; nicht bei Grad IV (mehr Rezidive).</li>
        <li>Nicht empfohlen: Doppler-gesteuerte Arterienligatur bei Grad III–IV, STARR, Sphinkterotomie, Kryotherapie, Whitehead.</li>
      </ul>
      <p><b>Besondere Lagen:</b> In der Schwangerschaft möglichst nicht operieren. Vor Ligatur oder Operation Clopidogrel und Prasugrel pausieren; niedrig dosiertes ASS ist möglich. Akute Hämorrhoidalthrombose zuerst konservativ.</p>`,
    komplikationen:`<ul><li>Nachblutung, Schmerzen, Harnverhalt, Stenose, Inkontinenz.</li><li>Selten, aber gefährlich: <b>septische Komplikationen</b> bis zur Fournier-Gangrän – bei Fieber, zunehmenden Schmerzen oder Harnverhalt nach dem Eingriff sofort abklären.</li></ul>`,
    nachsorge:`<ul><li>Stuhlregulation, Schmerztherapie; topisches Nitroglycerin gegen Schmerzen möglich.</li><li>Keine Routine-Antibiotika, kein Routine-Metronidazol.</li></ul>`,
    stimmt:
      H.stimmt("Hämorrhoiden hat man oder nicht","stimmt nicht","Jeder hat Hämorrhoiden – sie sind normales Gewebe. Behandelt wird nur das Hämorrhoidalleiden.")+
      H.stimmt("Blut am Papier sind immer Hämorrhoiden","gefährlich","Ab etwa 40 Jahren soll eine Blutung endoskopisch abgeklärt werden, um ein Karzinom auszuschließen.")+
      H.stimmt("Der äußere schmerzhafte Knoten ist eine Hämorrhoide","meist nicht","Ein plötzlicher, praller, bläulicher Knoten am Analrand ist meist eine perianale Venenthrombose – eine andere Erkrankung."),
    pruefung:`<ul><li>Goligher-Stadien nennen.</li><li>Warum ist die Gummibandligatur kaum schmerzhaft, und wo darf man sie nicht setzen?</li><li>Wann Stapler-Hämorrhoidopexie, wann nicht?</li><li>Was ist eine Fournier-Gangrän?</li></ul>`,
    leitlinie:H.unsicher("Die Leitlinie ist von 2019 und wird überarbeitet.")+
      H.rec("A","Milligan-Morgan, Ferguson und Parks sind gleichwertig.","")+
      H.rec("A","Stapler-Hämorrhoidopexie beim zirkulären Grad III; nicht bei Grad IV.","")+
      H.rec("A","Keine Doppler-gesteuerte Arterienligatur bei Grad III–IV; kein STARR; keine Sphinkterotomie; keine Kryotherapie.","")+
      H.rec("A","Keine routinemäßige Antibiotikaprophylaxe.","")+
      H.rec("B","Gummibandligatur bevorzugt bei Grad II; bei Grad II–III Ligatur statt Sklerosierung.","")+
      H.rec("B","Ballaststoffe bzw. Quellmittel verbessern die Beschwerden.","Evidenzlevel Ia")+
      H.recBundle("Weitere Empfehlungen (gebündelt)",[
        "Asymptomatische Hämorrhoiden nicht invasiv behandeln (Konsens).",
        "Sklerosierung mit Polidocanol bei Grad I–II möglich (0); auch unter Gerinnungshemmung (Konsens).",
        "Ligatur bei Grad I und III möglich (0); Lokalanästhesie senkt Schmerz (0).",
        "Bipolare Schere oder Ultraschall bei konventioneller OP bevorzugt (A); Fansler-Anderson nur Sonderfälle (B); Whitehead nicht mehr (Konsens).",
        "Postoperativ: topisches Nitroglycerin möglich (0); kein Routine-Metronidazol (B); Pudendusblock bei Vollnarkose bevorzugt (B).",
        "Clopidogrel/Prasugrel vor Ligatur und OP vermeiden, niedrig dosiertes ASS möglich (A).",
        "Schwangerschaft: OP vermeiden, wenn konservativ möglich (Konsens). Akute Thrombose zuerst konservativ (Konsens)."
      ])
  },
  sources:[src("haemorrhoiden")],
  links:[["score","goligher"],["k","fissur"],["k","fistel"]],
  cards:[
    {q:"Goligher Grad III?",a:"Prolaps beim Pressen, muss manuell zurückgeschoben werden."},
    {q:"Bevorzugte Therapie beim Hämorrhoidalleiden Grad II?",a:"Gummibandligatur (B)."},
    {q:"Stapler-Hämorrhoidopexie – Indikation?",a:"Zirkulärer Grad III (A); nicht bei Grad IV (A)."},
    {q:"Typische Lage der Hämorrhoidalpolster?",a:"3, 7 und 11 Uhr in Steinschnittlage."}
  ],
  quiz:[{q:"Welches Verfahren wird beim Hämorrhoidalleiden Grad IV NICHT empfohlen?",o:["Milligan-Morgan","Ferguson","Stapler-Hämorrhoidopexie","Parks"],c:2,e:"Bei Grad IV ist die Rezidivrate nach Stapler-Verfahren höher; nicht empfohlen (A)."}]
});

fill("k","fissur",{
  syn:["Analfissur","Fissurektomie","Sphinkterotomie"],
  s:{
    kurz:`<ul>
      <li>Längsriss im Anoderm unterhalb der Linea dentata, meist <b>bei 6 Uhr</b> (hintere Kommissur). Leitsymptom: <b>starker Schmerz beim und nach dem Stuhlgang</b>, hellrotes Blut.</li>
      <li><b>Chronisch</b> nach mehr als 6–8 Wochen, oft mit Vorpostenfalte, hypertropher Papille, freiliegenden Sphinkterfasern.</li>
      <li><b>Atypische Lage</b> (seitlich, mehrere): an Morbus Crohn, Infektionen, Tumor denken und abklären.</li>
      <li><b>Zuerst 6 Wochen konservativ:</b> Ballaststoffe, bei chronischer Fissur topischer Kalziumantagonist; Nitrat möglich; Botulinumtoxin als Zweitlinie.</li>
      <li><b>Operation:</b> Fissurektomie als erste Wahl; laterale Sphinkterotomie nicht als Erstlinie (Inkontinenzrisiko); <b>keine Analdehnung</b>.</li>
    </ul>`,
    definition:`<p>Radiärer Defekt im Anoderm distal der Linea dentata. Etwa 80–90 % liegen an der hinteren Kommissur. Sekundäre Fissuren (z. B. bei Morbus Crohn) liegen häufiger untypisch.</p>`,
    anatomie:`<ul><li>Das <b>Anoderm</b> unter der Linea dentata ist sehr schmerzempfindlich.</li><li>Die <b>hintere Kommissur</b> ist am schlechtesten durchblutet; dort heilen Defekte am schlechtesten.</li><li>Der <b>M. sphincter ani internus</b> (glatt, unwillkürlich) sorgt für den Ruhedruck.</li></ul>`,
    entstehung:`<ol>
      <li>Harter Stuhl (manchmal Durchfall) reißt das Anoderm ein.</li>
      <li>Der Schmerz führt zu einem <b>Krampf des inneren Schließmuskels</b>.</li>
      <li>Der erhöhte Druck drückt die kleinen Gefäße zusammen; die ohnehin schlecht durchblutete hintere Kommissur wird noch schlechter versorgt: <b>Ischämie</b>.</li>
      <li>Der Defekt heilt nicht, der Schmerz hält an, der Krampf auch: ein <b>Teufelskreis</b>.</li>
      <li>Deshalb wirken alle Therapien, die den Schließmuskel entspannen (Kalziumantagonisten, Nitrate, Botulinumtoxin, Sphinkterotomie).</li>
    </ol>`,
    klinik:`<ul><li>Messerstichartiger Schmerz beim Stuhlgang, oft lange nachhaltend; hellrotes Blut.</li><li>Angst vor dem Stuhlgang, dadurch harter Stuhl – verstärkt den Kreislauf.</li></ul>`,
    diagnostik:`<ol><li>Inspektion durch vorsichtiges Spreizen – oft reicht das. Rektale Untersuchung und Proktoskopie nur, wenn der Schmerz es zulässt (sonst in Anästhesie).</li><li><b>Atypische Lage:</b> schrittweise abklären, auch Serologie und Mikrobiologie (z. B. HIV, CMV, Chlamydien); bei Verdacht auf Crohn Koloskopie mit Biopsie.</li></ol>`,
    therapie:`<p><b>Konservativ</b> – jedem Patienten zuerst 6 Wochen anbieten (außer bei Fistel oder deutlichen Sekundärveränderungen bzw. Wunsch nach OP):</p>
      <ul>
        <li>Ballaststoffe; auch langfristig gegen Rückfälle.</li>
        <li>Sitzbäder und Lokalanästhetika lindern, heilen aber nicht.</li>
        <li><b>Chronische Fissur:</b> topischer <b>Kalziumantagonist</b> (z. B. Nifedipin) als erste medikamentöse Wahl über 3–8 Wochen. Nitrate gleich wirksam, aber häufig Kopfschmerzen.</li>
        <li><b>Botulinumtoxin</b> als Zweitlinie bei Versagen der Kalziumantagonisten; nicht bei akuter Fissur.</li>
      </ul>
      <p><b>Operativ:</b></p>
      <ul>
        <li><b>Fissurektomie</b> als erste chirurgische Wahl; Sekundärveränderungen mit entfernen; Histologie.</li>
        <li>Verschiebelappen ergänzend oder nach erfolgloser Fissurektomie; Botulinumtoxin kann kombiniert werden.</li>
        <li><b>Laterale Internus-Sphinkterotomie</b>: höchste Heilungsrate, aber mehr Inkontinenz – nicht als Erstlinie; nicht nach Geburt, bei schwachem Schließmuskel oder Voroperationen.</li>
        <li><b>Keine Analdehnung</b>.</li>
      </ul>`+H.unsicher("Präparate und Dosierungen nach Fachinformation; topische Kalziumantagonisten sind oft Rezepturen."),
    komplikationen:`<p>Chronifizierung, Fistel, nach Sphinkterotomie Inkontinenz.</p>`,
    stimmt:H.stimmt("Bei chronischer Fissur sofort Sphinkterotomie","stimmt nicht","Erst konservativ, dann Fissurektomie. Die Sphinkterotomie soll wegen des Inkontinenzrisikos nicht die Erstlinie sein (A).")+
      H.stimmt("Analdehnung entspannt den Schließmuskel und hilft","stimmt nicht","Die Analdehnung soll nicht erfolgen: weniger Heilung, höchste Inkontinenzrate (A)."),
    pruefung:`<ul><li>Warum heilt die Fissur bei 6 Uhr schlecht?</li><li>Stufentherapie der chronischen Fissur?</li><li>Woran denken Sie bei seitlicher Fissur?</li></ul>`,
    leitlinie:
      H.rec("A","Jedem Patienten vor einer Operation 6 Wochen konservative Therapie anbieten.","Empfehlung 17")+
      H.rec("A","Keine laterale Sphinkterotomie als Erstlinie.","Empfehlung 26")+
      H.rec("A","Keine Analdehnung.","Empfehlung 29")+
      H.rec("A","Sekundärveränderungen entfernen; Histologie nach Fissurektomie.","Empfehlungen 30 und 31")+
      H.rec("B","Topische Kalziumantagonisten als erste medikamentöse Wahl bei chronischer Fissur.","Empfehlungen 14 und 18")+
      H.rec("B","Fissurektomie als erste chirurgische Wahl.","Empfehlung 23")+
      H.recBundle("Weitere Empfehlungen (gebündelt)",[
        "Atypische Lage: schrittweise abklären; bei Crohn-Verdacht Koloskopie mit Biopsie (EK).",
        "Ballaststoffe bei akuter Fissur; langfristig gegen Rückfälle (EK/B).",
        "Sitzbäder und Lokalanästhetika möglich (0).",
        "Nitrate möglich (0). Botulinumtoxin nicht bei akuter Fissur (EK); Zweitlinie bei chronischer Fissur (0).",
        "Verschiebelappen möglich (0). Offene und geschlossene Sphinkterotomie gleichwertig (0)."
      ])
  },
  sources:[src("fissur")],
  links:[["k","haemorrhoiden"],["k","fistel"],["k","crohn"]],
  cards:[
    {q:"Typische Lage der Analfissur?",a:"Hintere Kommissur, 6 Uhr in Steinschnittlage (80–90 %)."},
    {q:"Erste medikamentöse Wahl bei chronischer Analfissur?",a:"Topischer Kalziumantagonist (z. B. Nifedipin), 3–8 Wochen (B)."},
    {q:"Erste chirurgische Wahl bei Analfissur?",a:"Fissurektomie (B)."},
    {q:"Ab wann gilt eine Analfissur als chronisch?",a:"Nach mehr als 6–8 Wochen."}
  ],
  quiz:[{q:"Welches Verfahren soll bei Analfissur nicht mehr angewendet werden?",o:["Fissurektomie","Botulinumtoxin","Analdehnung","Topisches Nifedipin"],c:2,e:"Analdehnung: geringere Heilung, höchste Inkontinenzrate (A, soll nicht)."}]
});

fill("k","fistel",{
  syn:["Analabszess","Analfistel","Parks","Fadendrainage","Seton"],
  s:{
    kurz:`<ul>
      <li><b>Abszess und Fistel sind dieselbe Krankheit</b>: der Abszess das akute, die Fistel das chronische Stadium. Ursprung sind die Proktodealdrüsen.</li>
      <li><b>Abszess:</b> Diagnose klinisch; operieren, der Zeitpunkt richtet sich nach den Beschwerden. Großzügig drainieren, Schließmuskel schonen.</li>
      <li>Nach ausreichender Drainage <b>keine Routine-Antibiotika</b>; Ausnahmen: Immunsuppression, ausgedehnte Weichteilinfektion, systemische Zeichen.</li>
      <li><b>Keine wiederholte Tamponade</b> der Wunde.</li>
      <li><b>Fistel bei der Abszess-OP:</b> nur sehr vorsichtig suchen; oberflächliche Fistel kann gespalten werden, hohe Fisteln mit Faden drainieren und später versorgen.</li>
      <li><b>Fistel:</b> oberflächlich spalten; hohe oder komplexe Fisteln schließmuskelschonend (Verschiebelappen, LIFT).</li>
    </ul>`,
    definition:`<ul>
      <li><b>Analabszess:</b> Eiteransammlung im Gewebe um Anus und Rektum.</li>
      <li><b>Analfistel:</b> Gang von einer inneren Öffnung (meist an der Linea dentata) zur Haut neben dem After.</li>
      <li>Fisteln bei Morbus Crohn, Tuberkulose, HIV oder Tumor sind eigene Krankheitsbilder und nicht Teil dieser Leitlinien.</li>
    </ul>`,
    anatomie:`<ul>
      <li>Die <b>Proktodealdrüsen</b> münden in den Krypten an der Linea dentata; ihre Gänge reichen bis in den intersphinktären Raum.</li>
      <li><b>Abszessräume:</b> perianal, intersphinktär, ischioanal, supralevatorisch. Ein ischioanaler Abszess kann sich hinter dem Anus auf die Gegenseite ausbreiten (Hufeisenabszess).</li>
      <li>Wie viel Schließmuskel eine Fistel umfasst, bestimmt, ob man sie spalten darf.</li>
    </ul>`,
    entstehung:`<ol>
      <li>Eine <b>Proktodealdrüse</b> verstopft und entzündet sich.</li>
      <li>Die Entzündung breitet sich im <b>intersphinktären Raum</b> aus.</li>
      <li>Je nach Weg des geringsten Widerstands entsteht ein Abszess: nach unten <b>perianal</b>, durch den äußeren Schließmuskel <b>ischioanal</b>, nach oben <b>supralevatorisch</b>.</li>
      <li>Der Abszess bricht durch oder wird eröffnet. Bleibt die Verbindung zur Drüse bestehen, epithelisiert der Gang: <b>Fistel</b>.</li>
    </ol>`,
    klinik:`<ul><li><b>Abszess:</b> zunehmender pochender Schmerz, Schwellung, Rötung, Fieber; supralevatorische Abszesse oft ohne äußere Zeichen, mit Schmerz in der Tiefe.</li><li><b>Fistel:</b> wiederkehrendes Nässen, Eiter oder Blut aus einer kleinen Öffnung neben dem After; Schübe mit Schwellung.</li></ul>`,
    diagnostik:`<ol>
      <li><b>Abszess:</b> Anamnese, Inspektion, Tastuntersuchung. Bildgebung (Endosonografie, MRT oder CT) bei unklarem Befund, schwerer Sepsis oder Verdacht auf Fournier-Gangrän.</li>
      <li><b>Fistel:</b> Tastuntersuchung und Sondierung; Endosonografie oder MRT (gleichwertig) bei komplexen oder Rezidivfisteln. Keine Fistulografie; Koloskopie nur bei Verdacht auf CED.</li>
      <li>Histologie bei verdächtigem Befund.</li>
    </ol>`,
    klassifikation:`<p><b>Parks-Klassifikation der Analfistel</b>:</p>`+
      H.tbl(["Typ","Verlauf","Häufigkeit"],[
        ["I – intersphinktär","Zwischen innerem und äußerem Schließmuskel","Am häufigsten"],
        ["II – transsphinktär","Durch den äußeren Schließmuskel (tief oder hoch)","Zweithäufigste"],
        ["III – suprasphinktär","Über den Schließmuskel hinweg durch den Levator","Selten"],
        ["IV – extrasphinktär","Außerhalb des Schließmuskels vom Rektum zur Haut","Sehr selten"]
      ],true)+`<p>Typ I und tiefe Typ-II-Fisteln gelten als <b>einfach</b>, alle anderen als <b>hoch</b> oder <b>komplex</b>.</p>`,
    therapie:`<p><b>Abszess:</b></p>
      <ul>
        <li>Operation; Zeitpunkt nach Beschwerden; auch nach spontaner Perforation zeitnah semi-elektiv operieren.</li>
        <li>Zugang je nach Lage (perianal oder transrektal); großzügig drainieren, Schließmuskel schonen; bei ausgedehnten Abszessen Revision in Narkose großzügig erwägen.</li>
        <li>Abstrich meist nicht nötig; Histologie bei Verdacht.</li>
        <li><b>Fistelsuche:</b> höchstens sehr vorsichtig, nichts erzwingen. Oberflächliche Fistel kann ein Erfahrener spalten; hohe Fistel mit <b>Faden (Seton)</b> drainieren und in einem zweiten Eingriff versorgen.</li>
        <li><b>Wundpflege:</b> Öffnung offen halten, regelmäßig spülen (Leitungswasser genügt); keine wiederholte Tamponade.</li>
        <li><b>Antibiotika</b> nur bei Immunsuppression, ausgedehnter Weichteilinfektion oder systemischen Zeichen, dann 5–7 Tage.</li>
      </ul>
      <p><b>Fistel:</b></p>
      <ul>
        <li><b>Fistelspaltung</b> bei oberflächlichen Fisteln – höchste Heilungsrate. Wird mehr als etwa ein Drittel des Schließmuskels durchtrennt: Rekonstruktion im selben Eingriff.</li>
        <li><b>Fadendrainage:</b> locker zur Drainage oder als Langzeitfaden bei komplexen Fisteln; ein <b>schneidender Faden</b> wird nicht empfohlen.</li>
        <li><b>Schließmuskelschonend</b> bei hohen oder komplexen Fisteln: Verschiebelappen, LIFT (Ligatur des intersphinktären Gangs).</li>
        <li>Fibrinkleber, Plug, Laser, Clip, VAAFT: geringere oder nicht überlegene Heilungsraten.</li>
      </ul>`,
    komplikationen:`<ul><li><b>Inkontinenz</b> – wichtigste Komplikation; Risiko steigt mit dem durchtrennten Schließmuskel, Voroperationen, weiblichem Geschlecht und Alter.</li><li><b>Rezidiv</b> – häufiger bei komplexen, hohen und Rezidivfisteln.</li><li>Fournier-Gangrän bei verschleppter Behandlung.</li></ul>`,
    stimmt:H.stimmt("Nach Abszessspaltung täglich tamponieren","stimmt nicht","Wiederholtes Tamponieren soll vermieden werden (A). Spülen mit Leitungswasser reicht.")+
      H.stimmt("Bei jedem Abszess Antibiotika","stimmt nicht","Nach ausreichender Drainage keine Routine-Antibiotika; Ausnahmen sind Immunsuppression, ausgedehnte Weichteilinfektion und systemische Zeichen.")+
      H.stimmt("Bei der Abszess-OP immer die Fistel suchen und spalten","stimmt nicht","Die Fistel wird höchstens vorsichtig gesucht und nicht erzwungen. Nur oberflächliche Fisteln werden gleich gespalten."),
    pruefung:`<ul><li>Parks-Klassifikation erklären.</li><li>Wann spalten, wann Faden, wann Verschiebelappen?</li><li>Was ist ein Hufeisenabszess?</li><li>Was ist die Goodsall-Regel? (Äußere Öffnungen hinter einer gedachten Querlinie münden meist bogenförmig bei 6 Uhr, vordere meist radiär.)</li></ul>`+H.unsicher("Die Goodsall-Regel ist eine klassische Faustregel und nicht Teil der Leitlinie; sie trifft nicht immer zu."),
    leitlinie:
      H.rec("A","Wiederholte postoperative Wundtamponade vermeiden.","Analabszess 13.5")+
      H.rec("A","Oberflächliche Fistel bei der Abszess-OP kann ein Erfahrener spalten; unklare oder hohe Fisteln in einem zweiten Eingriff versorgen.","Analabszess 10.2 (A/B)")+
      H.rec("B","Ausreichende Drainage; bei ausgedehnten Abszessen Revision in Narkose großzügig erwägen.","Analabszess 9.1")+
      H.rec("B","Fistelsuche höchstens sehr vorsichtig, Fistel nicht erzwingen.","Analabszess 10.3")+
      H.rec("B","Keine Routine-Antibiotika nach ausreichender Drainage; Ausnahmen Immunsuppression, ausgedehnte Weichteilinfektion, systemische Zeichen (5–7 Tage).","Analabszess 13.4")+
      H.recBundle("Weitere Empfehlungen (gebündelt)",[
        "Diagnose klinisch; Bildgebung bei unklarem Befund, schwerer Sepsis, Verdacht auf Fournier (EK).",
        "Operativ; auch nach Spontanperforation semi-elektiv operieren (EK).",
        "Abstrich meist nicht nötig (0); Histologie bei verdächtigem Befund (EK).",
        "Faden bei hoher Fistel; in die Aufklärung aufnehmen.",
        "Wundöffnung offen halten, regelmäßig spülen (EK).",
        "Analfistel (Version 3.1, 2026): Spaltung nur bei oberflächlichen Fisteln; bei mehr als einem Drittel Schließmuskel Rekonstruktion; kein schneidender Faden; Verschiebelappen oder LIFT bei komplexen Fisteln."
      ])+H.unsicher("Die Fistel-Empfehlungen sind hier nach der Patientenfassung der Leitlinie 3.1 zusammengefasst; die Grade stehen in der Langfassung.")
  },
  sources:[src("abszess"), src("fistel")],
  links:[["k","haemorrhoiden"],["k","fissur"],["k","crohn"]],
  cards:[
    {q:"Parks I–IV?",a:"I intersphinktär, II transsphinktär, III suprasphinktär, IV extrasphinktär."},
    {q:"Antibiotika nach Analabszess-Drainage?",a:"Nicht routinemäßig; nur bei Immunsuppression, ausgedehnter Weichteilinfektion oder systemischen Zeichen (5–7 Tage)."},
    {q:"Hohe Fistel bei Abszess-OP gefunden – Vorgehen?",a:"Fadendrainage (Seton), definitive Versorgung in zweitem Eingriff."},
    {q:"Schließmuskelschonende Verfahren bei komplexer Fistel?",a:"Verschiebelappen, LIFT."}
  ],
  quiz:[{q:"Was soll nach Analabszess-Spaltung vermieden werden?",o:["Spülen mit Leitungswasser","Wiederholte Tamponade","Offenhalten der Wunde","Schmerztherapie"],c:1,e:"Wiederholte Tamponade soll vermieden werden (A)."}]
});

fill("k","pilonidal",{
  syn:["Steißbeinfistel","Pilonidalsinus","Karydakis","Limberg","Pit Picking"],
  s:{
    kurz:`<ul>
      <li>Erworbene Erkrankung durch <b>eingespießte Haare</b> in der Gesäßfalte (Fremdkörpergranulom).</li>
      <li><b>Ohne Beschwerden:</b> keine Therapie.</li>
      <li><b>Akuter Abszess:</b> zeitnah entlasten; kleine Befunde gleich definitiv versorgen; danach abwarten oder definitiv operieren.</li>
      <li><b>Chronisch:</b> elektiv operieren. Kleine Befunde minimalinvasiv (Pit Picking); große mit Lappenplastik außerhalb der Mittellinie (<b>Karydakis</b> oder <b>modifizierter Limberg</b>).</li>
      <li><b>Kein Primärverschluss in der Mittellinie.</b> Keine Routine-Antibiotika bei offenen oder minimalinvasiven Verfahren.</li>
      <li>Unter 22 Jahren: <b>Laser-Haarentfernung</b> gegen Rezidive.</li>
    </ul>`,
    definition:`<p>Chronisch-entzündliche Erkrankung der Haut und Unterhaut in der Rima ani, meist bei jungen Erwachsenen, Männer häufiger. Typisch sind kleine Grübchen (Pits) in der Mittellinie.</p>`,
    entstehung:`<ol>
      <li>Abgebrochene, scharfe Haare sammeln sich in der Gesäßfalte.</li>
      <li>Durch Reibung und Bewegung werden sie <b>mit der Wurzel voran</b> in die Haut gebohrt: Es entstehen Pits.</li>
      <li>Um die Haare bildet sich ein <b>Fremdkörpergranulom</b>.</li>
      <li>Bakterien gelangen hinein: <b>Abszess</b>, später Fistelgänge zur Seite.</li>
    </ol>
    <p>Mangelnde Hygiene ist nicht als Ursache belegt.</p>`,
    klinik:`<ul><li>Akut: schmerzhafte Schwellung, Rötung, Fieber (Abszess).</li><li>Chronisch: Nässen, wiederkehrende Entzündungen, sichtbare Pits in der Mittellinie.</li></ul>`,
    diagnostik:`<p>Anamnese und Untersuchung reichen; Bildgebung und Proktoskopie sind meist nicht nötig. Akuten Abszess und chronische Form unterscheiden.</p>`,
    therapie:`<ul>
      <li><b>Asymptomatisch:</b> keine Therapie.</li>
      <li><b>Abszess:</b> zeitnah chirurgisch entlasten; kleine Abszesse können bei Erstvorstellung definitiv ohne große Exzision versorgt werden. Nach der Wundheilung abwarten oder definitiv operieren.</li>
      <li><b>Chronisch:</b> elektiv.
        <ul>
          <li><b>Pit Picking</b> bei begrenzten Befunden; Sinusektomie möglich.</li>
          <li>Exzision mit offener Wundbehandlung möglich, aber so klein wie möglich.</li>
          <li><b>Karydakis-Plastik</b> oder <b>modifizierter Limberg-Lappen</b> als plastische Verfahren; tiefe Kreuzung der Mittellinie vermeiden. Cleft-Lift möglich.</li>
          <li><b>Kein Mittellinienverschluss</b> (Rezidive, Wunddehiszenz).</li>
          <li>Endoskopische Verfahren und Laser ohne Vorteil gegenüber anderen minimalinvasiven Methoden.</li>
        </ul></li>
      <li><b>Antibiotika:</b> keine Routineprophylaxe bei minimalinvasiven und offenen Verfahren; bei geschlossenen Verfahren Einmalgabe möglich.</li>
      <li>Keine Darmvorbereitung; keine Vakuumtherapie.</li>
      <li><b>Unter 22 Jahren:</b> Laser-Haarentfernung zur Rezidivprophylaxe, auch parallel zur OP. Nassrasur ist überholt.</li>
      <li>Kinder und Jugendliche: bevorzugt minimalinvasiv.</li>
    </ul>`,
    komplikationen:`<p>Wundheilungsstörung, lange Heilungsdauer bei offenen Wunden, Rezidiv (besonders nach Mittellinienverschluss).</p>`,
    stimmt:H.stimmt("Steißbeinfistel kommt von schlechter Hygiene","stimmt nicht","Hygiene ist nicht als Ursache belegt. Entscheidend sind eingespießte Haare.")+
      H.stimmt("Groß ausschneiden und in der Mitte zunähen","stimmt nicht","Ein Verschluss in der Mittellinie soll wegen Rezidiven und Dehiszenzen nicht erfolgen (B). Exzisionen so klein wie möglich."),
    pruefung:`<ul><li>Pathogenese des Sinus pilonidalis.</li><li>Warum keine Naht in der Mittellinie?</li><li>Karydakis vs. Limberg?</li></ul>`,
    leitlinie:
      H.rec("A","Karydakis-Plastik als plastisches Verfahren anbieten.","Empfehlung 18")+
      H.rec("A","Modifizierter Limberg-Lappen anbieten, tiefe Mittellinienkreuzung vermeiden.","Empfehlung 20")+
      H.rec("A","Keine routinemäßige Antibiotikaprophylaxe bei minimalinvasiven oder offenen Verfahren.","Empfehlung 25")+
      H.rec("B","Pit Picking bei begrenzten Befunden anbieten.","Empfehlung 9")+
      H.rec("B","Kein Primärverschluss in der Mittellinie.","Empfehlung 16")+
      H.rec("B","Unter 22 Jahren Laser-Haarentfernung zur Rezidivprophylaxe, auch parallel zur OP.","Empfehlungen 35 und 39")+
      H.recBundle("Weitere Empfehlungen (gebündelt)",[
        "Asymptomatisch keine Therapie; Abszess zeitnah drainieren; chronisch elektiv (Konsens).",
        "Nach Abszessheilung abwarten oder definitiv operieren (0).",
        "Sinusektomie möglich (0); Cleft-Lift möglich (0).",
        "Geschlossene Verfahren: Einmal-Antibiose möglich (Konsens).",
        "Keine Darmvorbereitung (B). Keine Vakuumtherapie (Feststellung).",
        "Kinder/Jugendliche: minimalinvasiv bevorzugt (Konsens)."
      ])
  },
  sources:[src("pilonidal")],
  links:[["k","fistel"]],
  cards:[
    {q:"Sinus pilonidalis: Welcher Wundverschluss soll nicht erfolgen?",a:"Primärverschluss in der Mittellinie (B)."},
    {q:"Plastische Verfahren mit Grad-A-Empfehlung beim Sinus pilonidalis?",a:"Karydakis-Plastik und modifizierter Limberg-Lappen."},
    {q:"Rezidivprophylaxe bei Patienten unter 22 Jahren?",a:"Laser-Haarentfernung (B)."}
  ]
});

fill("k","anal-ca",{
  syn:["Analkanalkarzinom","Analrandkarzinom","HPV"],
  s:{
    kurz:`<ul>
      <li>Meist <b>Plattenepithelkarzinom</b>, in über 90 % HPV-assoziiert.</li>
      <li><b>Analrand</b> (beim Spreizen vollständig sichtbar) vs. <b>Analkanal</b> (nicht vollständig sichtbar).</li>
      <li>Kleines Analrandkarzinom (bis 2 cm, ohne Schließmuskel- oder Organbefall): <b>R0-Exzision mit 0,5 cm Abstand</b>.</li>
      <li><b>Analkanalkarzinom</b>: Standard ist die <b>primäre Radiochemotherapie</b>, nicht die Operation. Die Rektumexstirpation bleibt für Resttumor und Rezidiv.</li>
      <li>Vorsorge: Menschen mit HIV jährlich untersuchen.</li>
    </ul>`,
    definition:`<ul>
      <li><b>Analrand:</b> beim Spreizen der Gesäßhälften vollständig sichtbar, im Wesentlichen bis 5 cm um die Anokutanlinie.</li>
      <li><b>Analkanal:</b> beim Spreizen zumindest teilweise nicht sichtbar.</li>
      <li><b>Risikofaktoren:</b> HPV, HIV und andere Immunsuppression (z. B. nach Organtransplantation), rezeptiver Analverkehr, Rauchen, frühere HPV-assoziierte Läsionen.</li>
    </ul>`,
    entstehung:`<ol><li>Hochrisiko-HPV (vor allem Typ 16) infiziert die Übergangszone des Analkanals.</li><li>Virale Eiweiße schalten Tumorsuppressoren (p53, Rb) aus.</li><li>Es entstehen Vorstufen (anale intraepitheliale Neoplasien, HSIL).</li><li>Bei geschwächter Abwehr schreitet das häufiger zum Karzinom fort.</li></ol>`,
    klinik:`<p>Blutung, Schmerzen, Juckreiz, Knoten, Fremdkörpergefühl; oft lange als „Hämorrhoiden“ verkannt. Leistenlymphknoten tasten.</p>`,
    diagnostik:`<ol><li>Anamnese und Untersuchung mit Leistenlymphknoten.</li><li>Proktologische Untersuchung: rektale Untersuchung, Proktoskopie, je nach Befund Endosonografie oder Kolposkopie.</li><li>Biopsie mit HPV-Testung.</li><li>Staging mit Becken-MRT und weiterer Bildgebung; HIV-Test.</li></ol>`+H.unsicher("Die genauen Empfehlungen zu MRT, CT, PET-CT und HIV-Test stehen in Kapitel 7 und 8 der Langfassung und wurden hier nicht im Wortlaut geprüft."),
    therapie:`<ul>
      <li><b>Analrand bis 2 cm</b> ohne Schließmuskel- oder Organbefall: lokale R0-Exzision mit 0,5 cm Sicherheitsabstand.</li>
      <li><b>Analkanal</b> und größere Analrandtumoren: <b>primäre Radiochemotherapie</b> mit 5-FU (bzw. Capecitabin) und Mitomycin C. Der Schließmuskel bleibt so oft erhalten.</li>
      <li>Ansprechen nicht zu früh beurteilen: Tumoren bilden sich langsam über Monate zurück.</li>
      <li><b>Resttumor oder Rezidiv</b>: Rektumexstirpation (abdominoperineale Resektion) als Rettungsoperation.</li>
      <li>Bei Inkontinenz oder Fistel vor der Radiochemotherapie ein Stoma erwägen.</li>
    </ul>`+H.unsicher("Schemata, Zeitpunkt der Responsebeurteilung (häufig etwa 26 Wochen genannt) und Stoma-Indikationen stammen aus dem allgemeinen Standard; die genauen Leitlinienempfehlungen dazu waren im abgerufenen Text nicht sichtbar."),
    stimmt:H.stimmt("Ein Analkarzinom wird wie ein Rektumkarzinom operiert","stimmt nicht","Beim Analkanalkarzinom ist die primäre Radiochemotherapie Standard; operiert wird bei Resttumor oder Rezidiv."),
    pruefung:`<ul><li>Analrand vs. Analkanal – Definition und Therapie?</li><li>Warum Radiochemotherapie statt Operation?</li><li>Welche Risikogruppen sollen untersucht werden?</li></ul>`,
    leitlinie:H.unsicher("Die meisten Empfehlungen dieser Leitlinie sind Expertenkonsens ohne A/B/0-Grad.")+
      H.rec("EK","Analrand: beim Spreizen vollständig sichtbar, bis 5 cm um die Anokutanlinie; Analkanal: nicht vollständig sichtbar.","4.2")+
      H.rec("EK","Analrandkarzinom bis 2 cm ohne Sphinkter- oder Organinfiltration: R0-Exzision mit 0,5 cm Sicherheitsabstand.","6.6")+
      H.rec("EK","Histologische Sicherung durch Biopsie und HPV-Testung.","6.5")+
      H.rec("EK","Vorsorge jährlich bei allen HIV-Positiven; mindestens alle 36 Monate bei HIV-Negativen mit erhöhtem Risiko.","Kapitel 5")
  },
  sources:[src("analca")],
  links:[["k","haemorrhoiden"],["score","tnm"]],
  cards:[{q:"Analkanalkarzinom – Standardtherapie?",a:"Primäre Radiochemotherapie (5-FU/Capecitabin + Mitomycin C); OP bei Resttumor oder Rezidiv."},
         {q:"Analrandkarzinom bis 2 cm – Therapie?",a:"Lokale R0-Exzision mit 0,5 cm Sicherheitsabstand."}],
  quiz:[{q:"Analkanalkarzinom T2 N0. Standardtherapie?",o:["Rektumexstirpation","Lokale Exzision","Primäre Radiochemotherapie","Alleinige Chemotherapie"],c:2,e:"Beim Analkanalkarzinom ist die primäre Radiochemotherapie Standard; die Operation bleibt für Resttumor und Rezidiv."}]
});

fill("score","goligher",{
  title:"Goligher-Einteilung der Hämorrhoiden",
  s:{
    kurz:`<p>Teilt das Hämorrhoidalleiden nach dem <b>Ausmaß des Prolapses</b> ein. Die Beschwerden hängen aber nicht sicher vom Grad ab.</p>`,
    tabelle:H.tbl(["Grad","Befund","Therapie (S3, vereinfacht)"],[
      ["I","Nur proktoskopisch sichtbar, kein Prolaps","Konservativ; Sklerosierung oder Ligatur möglich"],
      ["II","Prolaps beim Pressen, zieht sich von selbst zurück","Gummibandligatur bevorzugt"],
      ["III","Prolaps beim Pressen, muss manuell zurückgeschoben werden","Ligatur möglich; OP; zirkulär: Stapler-Hämorrhoidopexie"],
      ["IV","Dauerhaft vorgefallen, nicht reponierbar","Exzisionsverfahren (Milligan-Morgan, Ferguson, Parks)"]
    ],true)
  },
  calc:{items:[{id:"g",label:"Befund",type:"select",opts:[["Nur proktoskopisch sichtbar",1],["Prolaps, zieht sich selbst zurück",2],["Prolaps, manuell reponierbar",3],["Dauerhaft vorgefallen",4]]}],
    show:r=>"Grad "+["","I","II","III","IV"][r],
    interpret:r=>["","Konservativ; Sklerosierung oder Ligatur möglich.","Gummibandligatur bevorzugt.","Ligatur möglich; bei Versagen OP; zirkulär: Stapler-Hämorrhoidopexie.","Exzisionsverfahren; kein Stapler."][r]},
  sources:[src("haemorrhoiden")],
  links:[["k","haemorrhoiden"]],
  cards:[{q:"Goligher IV?",a:"Dauerhaft vorgefallen, nicht reponierbar."}]
});
