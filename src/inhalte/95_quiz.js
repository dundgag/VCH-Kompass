// Zusätzliche Abfragefragen – Ziel: mindestens 2 je Kapitel. Format: [Frage, [Optionen], Index richtig, Erklärung]
function addQ(typ,id,qs){
  const e=({k:KRANKHEITEN,notfall:NOTFAELLE,op:OPS,periop:PERIOP,score:SCORES})[typ].find(x=>x.id===id); if(!e) throw new Error("Quiz: "+typ+"/"+id);
  qs.forEach(([q,o,c,x])=>e.quiz.push({q,o,c,e:x}));
}

// Krankheitsbilder
addQ("k","gerd",[["Welche Untersuchung soll vor einer Fundoplicatio eine Motilitätsstörung ausschließen?",["Impedanz-pH-Metrie","Hochauflösende Manometrie","Breischluck","CT Thorax"],1,"Die hochauflösende Manometrie schließt z. B. eine Achalasie aus (starke Empfehlung 5.3)."]]);
addQ("k","achalasie",[
  ["Typisches Symptom der Achalasie?",["Dysphagie nur für feste Speisen, langsam zunehmend","Dysphagie für Festes und Flüssiges von Beginn an","Sodbrennen ohne Dysphagie","Hämatemesis"],1,"Weil der Sphinkter nicht erschlafft, sind Festes und Flüssiges von Anfang an betroffen – anders als beim Tumor."],
  ["Was gehört zur laparoskopischen Heller-Myotomie dazu?",["Gastrektomie","Partielle Fundoplicatio","Pyloroplastik","Vagotomie"],1,"Die partielle Fundoplicatio (Dor/Toupet) senkt den Reflux nach der Myotomie."]]);
addQ("k","zenker",[
  ["Wo entsteht ein Zenker-Divertikel?",["Killian-Dreieck","Laimer-Dreieck","Epiphrenisch","Mitte der Speiseröhre"],0,"Im Killian-Dreieck oberhalb des M. cricopharyngeus."],
  ["Welcher Teil der Therapie behandelt die Ursache?",["Divertikelabtragung allein","Myotomie des M. cricopharyngeus","PPI","Ballondilatation des unteren Sphinkters"],1,"Ohne Myotomie bleibt die Ursache (Sphinkter) bestehen."]]);
addQ("k","oesophagus-ca",[["Welche Lymphadenektomie ist bei der Ösophagektomie Standard?",["Keine","Zwei-Feld (abdominal und thorakal)","Drei-Feld immer","Nur zervikal"],1,"Zwei-Feld-Lymphadenektomie ist Standard (EK 8.11)."]]);
addQ("k","boerhaave",[
  ["Wo reißt die Speiseröhre beim Boerhaave-Syndrom meist?",["Proximal rechts","Distal links","Mitte vorn","Am oberen Sphinkter"],1,"Typisch ist die distale, linksseitige Ruptur."],
  ["Bildgebung der Wahl?",["Röntgen mit Barium","CT mit oralem wasserlöslichem Kontrastmittel","Sonografie","MRT"],1,"Die CT mit wasserlöslichem Kontrastmittel zeigt Austritt, Mediastinalluft und Erguss."]]);
addQ("k","ulkus",[
  ["Häufigste Ursachen des peptischen Ulkus?",["Stress und scharfes Essen","H. pylori und NSAR/ASS","Gallereflux","Alkohol allein"],1,"H. pylori und NSAR/ASS sind die Hauptursachen."],
  ["Warum wird ein Magenulkus biopsiert und kontrolliert?",["Um H. pylori zu kultivieren","Um ein ulzeriertes Karzinom nicht zu übersehen","Wegen Blutungsgefahr","Weil es immer operiert wird"],1,"Magenulzera können Karzinome sein."]]);
addQ("k","gist",[
  ["Aus welchen Zellen gehen GIST hervor?",["Belegzellen","Cajal-Zellen","Paneth-Zellen","Enterochromaffine Zellen"],1,"GIST entstehen aus den interstitiellen Cajal-Zellen."],
  ["Was ist bei der GIST-Resektion besonders wichtig?",["Systematische Lymphadenektomie","Tumorruptur vermeiden","Immer Gastrektomie","Netzresektion"],1,"Eine Ruptur verschlechtert die Prognose; Lymphadenektomie nur bei Befall."]]);
addQ("k","crohn",[
  ["Welche Aussage zur Crohn-Chirurgie stimmt?",["Großzügig resezieren senkt Rezidive","Darmsparend operieren","Immer Proktokolektomie","Abszess sofort resezieren"],1,"Rezidive kommen trotzdem; Ziel ist Darmerhalt."],
  ["Wie ist die Entzündung beim Morbus Crohn?",["Nur mukosal, kontinuierlich","Transmural, diskontinuierlich","Nur im Rektum","Nur im Magen"],1,"Transmural und diskontinuierlich – daher Fisteln und Stenosen."]]);
addQ("k","colitis",[
  ["Notfalloperation bei fulminanter Colitis ulcerosa?",["Proktokolektomie mit Pouch","Subtotale Kolektomie mit endständigem Ileostoma","Hemikolektomie links","Sigmaresektion"],1,"Im Notfall bleibt das Rektum; Pouch später elektiv."],
  ["Wo beginnt die Colitis ulcerosa?",["Im terminalen Ileum","Im Rektum","Im Zäkum","Im Magen"],1,"Sie beginnt im Rektum und breitet sich kontinuierlich nach oral aus."]]);
addQ("k","meckel",[
  ["Warum blutet ein Meckel-Divertikel?",["Angiodysplasie","Ektope Magenschleimhaut bildet Säure","Varizen","Divertikulitis"],1,"Säure aus ektoper Magenschleimhaut ulzeriert das Ileum."],
  ["Welche Untersuchung bei Blutungsverdacht beim Kind?",["Meckel-Szintigrafie","Koloskopie","Gastroskopie","Breischluck"],0,"Technetium reichert sich in Magenschleimhaut an."]]);
addQ("k","net",[
  ["Wann tritt das Karzinoidsyndrom typischerweise auf?",["Bei jedem Dünndarm-NET","Meist bei Lebermetastasen","Nur bei Appendix-NET","Nur bei Magen-NET"],1,"Die Leber baut Serotonin ab; erst Lebermetastasen geben es in den Kreislauf."],
  ["Was gehört zur Resektion eines Dünndarm-NET?",["Nur Tumorexzision","Mesenteriale Lymphadenektomie und Abtasten des ganzen Dünndarms","Gastrektomie","Keine Operation"],1,"Dünndarm-NET sind oft multifokal und streuen ins Mesenterium."]]);
addQ("k","haemorrhoiden",[["Wo darf eine Gummibandligatur nicht gesetzt werden?",["Oberhalb der Linea dentata","Unterhalb der Linea dentata","Bei 3 Uhr","Bei Grad II"],1,"Unterhalb der Linea dentata ist das Anoderm schmerzempfindlich."]]);
addQ("k","fissur",[["Warum heilt die Fissur an der hinteren Kommissur schlecht?",["Zu viel Durchblutung","Schlechte Durchblutung, verstärkt durch Sphinkterkrampf","Infektion mit Pilzen","Wegen Hämorrhoiden"],1,"Der Krampf des Internus drückt die Gefäße zusammen – Ischämie."]]);
addQ("k","fistel",[["Was wird bei der Analfistel nicht empfohlen?",["Lockerer Faden","Verschiebelappen","Schneidender Faden","Fistelspaltung oberflächlicher Fisteln"],2,"Der schneidende Faden wird abgeraten."]]);
addQ("k","pilonidal",[
  ["Ursache des Sinus pilonidalis?",["Mangelnde Hygiene","Eingespießte Haare","Angeborene Fistel","Analdrüsen"],1,"Haare bohren sich in die Haut; Hygiene ist nicht als Ursache belegt."],
  ["Welche Plastiken haben Grad-A-Empfehlung?",["Mittellinienverschluss","Karydakis und modifizierter Limberg","Nur offene Wundbehandlung","V-Y-Plastik"],1,"Karydakis (Empf. 18) und Limberg (Empf. 20), beide A."]]);
addQ("k","anal-ca",[["Wie ist der Analrand definiert?",["Oberhalb der Linea dentata","Beim Spreizen vollständig sichtbar, bis 5 cm um die Anokutanlinie","Nur im Rektum","Alles unterhalb von 16 cm"],1,"Analrand: beim Spreizen vollständig sichtbar."]]);
addQ("k","hcc",[["HCC 2 cm, ungünstige Lage, eingeschränkte Leberfunktion. Primäre Therapie?",["Hemihepatektomie","Thermoablation","Abwarten","Systemtherapie"],1,"Primäre Thermoablation (A, Empf. 3.51)."]]);
addQ("k","lebermeta",[
  ["Häufigste Ursache von Lebermetastasen in der Viszeralchirurgie?",["Mammakarzinom","Kolorektales Karzinom","Schilddrüsenkarzinom","Melanom"],1,"Venöser Abfluss über die Pfortader."],
  ["Wozu dient eine Pfortaderembolisation?",["Blutstillung","Wachstum der künftigen Restleber","Tumorverkleinerung","Schmerztherapie"],1,"Die Restleber soll groß genug werden."]]);
addQ("k","leberzysten",[
  ["Alveoläre Echinokokkose: Therapie?",["PAIR","Radikale Resektion plus Albendazol","Nur Beobachtung","Laparoskopische Entdachung"],1,"Wächst wie ein Tumor – R0-Resektion plus Albendazol."],
  ["Einfache Leberzyste ohne Beschwerden?",["Resektion","Keine Therapie","Albendazol","PAIR"],1,"Einfache Zysten werden nur bei Beschwerden behandelt."]]);
addQ("k","choledocholithiasis",[
  ["Cholangitis bei Gangstein: ERC wann?",["Innerhalb von 24 Stunden","Nach 1 Woche","Nur elektiv","Nie"],0,"Empfehlung 6.40, Grad A."],
  ["Mittlere Wahrscheinlichkeit für Gangsteine – nächster Schritt?",["Diagnostische ERC","Endosonografie oder MRCP","CT","Sofortige Operation"],1,"Erst EUS oder MRCP, dann Entscheidung über ERC (A)."]]);
addQ("k","klatskin",[
  ["Wo liegt ein Klatskin-Tumor?",["Papille","Hepatikusgabel","Gallenblasenhals","Pankreaskopf"],1,"Perihiläres Cholangiokarzinom an der Hepatikusgabel."],
  ["Lebertransplantation beim nicht resektablen perihilären CCA?",["Standard","Nur in Studien","Nie diskutiert","Immer zuerst"],1,"Nur unter Studienbedingungen (Empf. 4.29)."]]);
addQ("k","gb-ca",[
  ["Zufälliges Gallenblasenkarzinom pT1b – Vorgehen?",["Keine weitere Therapie","Onkologische Nachresektion bei kurativer Absicht","Nur Chemotherapie","Nur Nachsorge"],1,"Ab T1b onkologische Nachresektion."],
  ["Adjuvante Therapie nach Resektion biliärer Karzinome?",["Keine","Capecitabin","FOLFIRINOX","Imatinib"],1,"Capecitabin nach R0/R1-Resektion (B)."]]);
addQ("k","pankreatitis-akut",[["Infizierte Nekrose: bevorzugtes Vorgehen?",["Sofortige offene Nekrosektomie","Step-up, bevorzugt endoskopisch","Nur Antibiotika dauerhaft","Whipple"],1,"Step-up-Ansatz (A), endoskopischer Zugang bevorzugt (B)."]]);
addQ("k","pankreatitis-chron",[
  ["Enzymersatz bei chronischer Pankreatitis: wann einnehmen?",["Nüchtern morgens","Zu den Mahlzeiten","Abends","Nur bei Schmerzen"],1,"Pankreatin zu den Mahlzeiten (A)."],
  ["Gangsteine: langfristig bessere Therapie?",["Endoskopie","Operation","Nur Analgetika","ESWL allein"],1,"Operation langfristig überlegen (B)."]]);
addQ("k","ipmn",[
  ["Absolute OP-Indikation bei IPMN?",["Zyste 2 cm ohne weitere Zeichen","Hauptgang ≥ 10 mm","CA 19-9 leicht erhöht","Zufallsbefund"],1,"Hauptgang ≥ 10 mm ist absolut; CA 19-9 nur relativ."],
  ["Wie verhalten sich seröse Zystadenome meist?",["Fast immer gutartig","Hoch maligne","Immer resezieren","Wie Karzinome"],0,"Seröse Zystadenome sind fast immer gutartig."]]);
addQ("k","milzruptur",[
  ["Kreislaufstabile Milzverletzung, Kontrastmittelaustritt im CT. Vorgehen?",["Splenektomie","Angioembolisation und Überwachung","Entlassung","Laparoskopie"],1,"Nicht operativ mit Angioembolisation bei Blush."],
  ["Welche Impfungen nach Splenektomie?",["Hepatitis B","Pneumokokken, Meningokokken, Haemophilus influenzae b","Tetanus allein","Keine"],1,"Schutz vor OPSI durch bekapselte Erreger."]]);
addQ("k","splenektomie-ind",[
  ["Typische hämatologische Indikation zur Splenektomie?",["Eisenmangelanämie","Therapierefraktäre ITP","Vitamin-B12-Mangel","Hämophilie"],1,"Therapierefraktäre ITP, hereditäre Sphärozytose."],
  ["Was ist OPSI?",["Postoperative Ileus","Fulminante Sepsis nach Splenektomie","Pankreasfistel","Thrombose"],1,"Overwhelming Post-Splenectomy Infection."]]);
addQ("k","narbenhernie",[["Was soll bei der Narbenhernienreparation mit der Faszienlücke geschehen?",["Mit Netz überbrücken","Verschließen","Offen lassen","Nur Hautnaht"],1,"Lücke verschließen, nicht überbrücken (EHS, stark)."]]);
addQ("k","nabelhernie",[
  ["Bevorzugte Netzlage bei Nabelhernie?",["Onlay","Präperitoneal","Intraperitoneal immer","Kein Netz"],1,"Präperitoneal laut EHS/AHS."],
  ["Was ist eine epigastrische Hernie?",["Hernie in der Linea alba oberhalb des Nabels","Hernie am Leistenband","Hernie durch das Zwerchfell","Narbenhernie"],0,"Primäre Hernie der Linea alba."]]);
addQ("k","schenkelhernie",[
  ["Lage der Schenkelhernie?",["Lateral der A. femoralis über dem Leistenband","Medial der V. femoralis unter dem Leistenband","Im Leistenkanal","Am Nabel"],1,"Durch den Femoralkanal medial der Vene."],
  ["Warum zeitnah operieren?",["Kosmetik","Hohes Inkarzerationsrisiko","Schmerzen sind stark","Wegen Rezidiven"],1,"Enge, starre Pforte – häufige Einklemmung."]]);
addQ("k","struma",[["Welcher Laborwert schließt vor Schilddrüsen-OP ein medulläres Karzinom aus?",["TSH","Basales Calcitonin","Thyreoglobulin","PTH"],1,"Basales Calcitonin (E3)."]]);
addQ("k","sd-ca",[["Wie streut das papilläre Schilddrüsenkarzinom vor allem?",["Hämatogen","Lymphogen","Per continuitatem","Gar nicht"],1,"Papillär lymphogen, follikulär hämatogen."]]);
addQ("k","phpt",[
  ["pHPT: Einfluss der Lokalisationsdiagnostik?",["Bestimmt die Indikation","Bestimmt den Zugang, nicht die Indikation","Ersetzt die OP","Unnötig"],1,"Negative Lokalisation → bilaterale Exploration."],
  ["Altersgrenze für die OP bei asymptomatischem pHPT?",["Nur unter 50","Unabhängig vom Alter","Nur über 70","Nur Frauen"],1,"Die 50-Jahres-Grenze ist nicht ausreichend belegt."]]);
addQ("k","nebenniere",[
  ["Hormoninaktives Inzidentalom 7 cm. Vorgehen?",["Beobachten","Operation, meist offen","Biopsie","Nur Medikamente"],1,"Über 6 cm OP-Indikation wegen Malignitätsrisiko."],
  ["Vorbereitung vor Phäochromozytom-OP?",["Betablocker zuerst","Alpha-Blockade","Kortison","Keine"],1,"Alpha-Blockade (bei Symptomen) gegen Blutdruckkrisen."]]);
addQ("k","peritonitis",[
  ["Wichtigster Teil der Therapie der sekundären Peritonitis?",["Nur Antibiotika","Fokussanierung","Abwarten","Parenterale Ernährung"],1,"Ohne Fokussanierung keine Heilung."],
  ["SBP (primäre Peritonitis) – Therapie?",["Laparotomie","Antibiotika","Drainage","Resektion"],1,"Keine Hohlorganläsion – Antibiotika."]]);
addQ("k","peritonealkarzinose",[
  ["Was ist der PCI?",["Pankreas-Cholestase-Index","Peritonealkarzinose-Index 0–39","Perfusionsindex","Prognose-Score für Ileus"],1,"13 Regionen × 0–3 Punkte."],
  ["HIPEC beim kolorektalen Karzinom?",["Gesicherter Standard","Zusatznutzen der Oxaliplatin-HIPEC nicht gezeigt","Immer kontraindiziert","Ersetzt die CRS"],1,"PRODIGE 7 zeigte keinen Vorteil."]]);
addQ("k","oesophagus-ca",[]);

// Notfälle
addQ("notfall","akutes-abdomen",[["Was ist bei Oberbauchschmerz immer auszuschließen?",["Nierenstein","Herzinfarkt","Appendizitis","Hernie"],1,"EKG und Troponin gehören dazu."]]);
addQ("notfall","ileus",[["Häufigste Ursache des Dünndarmileus?",["Tumor","Verwachsungen","Hernie","Gallenstein"],1,"Adhäsionen nach Voroperationen."]]);
addQ("notfall","perforation",[["Antibiotikadauer nach Ulkusperforation mit adäquater Sanierung?",["Kurz, 3–5 Tage","14 Tage","6 Wochen","Keine"],0,"WSES: kurze Gabe 3–5 Tage."]]);
addQ("notfall","ogib",[["Was nach gesicherter Varizenblutung?",["PPI fortführen","PPI absetzen, wenn keine andere Indikation","FFP geben","Routinemäßig nachspiegeln"],1,"PPI nach gesicherter Varizenblutung absetzen (stark)."]]);
addQ("notfall","ugib",[
  ["Instabil mit massiver Hämatochezie – erster diagnostischer Schritt?",["Koloskopie","Obere Blutung ausschließen (ÖGD)","Sonografie","Szintigrafie"],1,"Eine massive obere Blutung kann sich als Hämatochezie zeigen."],
  ["Stabile untere GI-Blutung: Koloskopie wann?",["Sofort ohne Vorbereitung","Nach Vorbereitung innerhalb 24–72 h","Nach 2 Wochen","Nie"],1,"Soll, stark."]]);
addQ("notfall","insuffizienz",[
  ["Typischer Zeitraum einer Anastomoseninsuffizienz?",["Tag 0","Tag 3–7","Nach 6 Wochen","Nach 1 Jahr"],1,"In dieser Phase ist die Wunde am schwächsten."],
  ["Instabiler Patient mit Peritonitis bei Insuffizienz. Vorgehen?",["Konservativ","Relaparotomie","Nur Drainage","Abwarten"],1,"Instabil/Peritonitis: Operation."]]);
addQ("notfall","platzbauch",[
  ["Warnzeichen eines Platzbauchs?",["Lachsfarbene, seröse Wundsekretion","Trockene Wunde","Fieber am OP-Tag","Ikterus"],0,"Typisch um den 5.–10. Tag."],
  ["Prävention beim Faszienverschluss?",["Große Stiche","Small Bites, Faden-zu-Wunde ≥ 4:1","Einzelknopfnähte mit Seide","Nur Hautnaht"],1,"EHS-Empfehlung."]]);
addQ("notfall","inkarzeration",[
  ["Inkarzerierte Hernie mit Rötung und Peritonismus?",["Taxis","Sofort operieren","Abwarten","Sonografie in 24 h"],1,"Strangulationszeichen – keine Reposition."],
  ["Was ist eine Reposition en bloc?",["Erfolgreiche Reposition","Darm samt Schnürring zurückgedrückt","Netzimplantation","Resektion"],1,"Die Einklemmung besteht weiter."]]);
addQ("notfall","mesenterialischaemie",[["Reihenfolge bei akuter arterieller Mesenterialischämie?",["Resektion vor Revaskularisation","Revaskularisation vor Resektion","Nur Antikoagulation","Abwarten"],1,"ESVS IIa: Revaskularisation vor Darmresektion."]]);
addQ("notfall","acs",[
  ["Wie wird der intraabdominelle Druck gemessen?",["Rektal","Intravesikal (Blase)","Arteriell","Zentralvenös"],1,"Blasendruck ist Standard."],
  ["Therapie des manifesten ACS trotz konservativer Maßnahmen?",["Mehr Volumen","Dekompressionslaparotomie","Diuretika","Nur Sedierung"],1,"WSACS-Empfehlung."]]);

// Operationen
addQ("op","appendektomie",[
  ["Wie findet man die Appendix sicher?",["Dem Mesenterium folgen","Den Tänien bis zur Basis folgen","Dem Ureter folgen","Über das Sigma"],1,"Die Tänien laufen an der Appendixbasis zusammen."],
  ["Wann Stapler statt Schlingen an der Basis?",["Immer","Bei entzündeter Basis","Nie","Bei Kindern"],1,"Dann mit Zäkumrand absetzen."]]);
addQ("op","cholezystektomie",[["Was tun, wenn die Critical View of Safety nicht erreichbar ist?",["Trotzdem clippen","Subtotale Cholezystektomie, Konversion oder Cholangiografie","OP beenden ohne Maßnahme","Hauptgang clippen"],1,"Bail-out statt Risiko einer Gangverletzung."]]);
addQ("op","hemikolektomie-re",[
  ["Welche Gefäße werden zentral abgesetzt?",["A. colica sinistra","A./V. ileocolica (± A. colica dextra)","A. mesenterica inferior","A. gastrica sinistra"],1,"Aus der AMS."],
  ["Was ist der Henle-Truncus?",["Arterie","Gastrokolischer Venenstamm","Lymphknoten","Nerv"],1,"Blutungsgefahr bei Zug."]]);
addQ("op","hemikolektomie-li",[
  ["Welcher Nervenplexus ist an der AMI-Wurzel gefährdet?",["Plexus brachialis","Plexus hypogastricus superior","Plexus coeliacus","N. vagus"],1,"Folge: Störung von Blase und Sexualfunktion."],
  ["Was ist die Riolan-Anastomose?",["Kolonanastomose","Gefäßverbindung A. colica media – A. colica sinistra","Lebervene","Lymphbahn"],1,"Verbindung AMS–AMI."]]);
addQ("op","sigmaresektion",[
  ["Distale Absetzung bei Divertikulitis?",["Im Sigma","Im oberen Rektum","Im Colon descendens","Analkanal"],1,"Kein Sigmarest, sonst Rezidive."],
  ["Wann Hartmann statt primärer Anastomose?",["Immer","Bei Sepsis oder Instabilität","Bei elektiven Eingriffen","Bei jungen Patienten"],1,"S3 Divertikel 8.3."]]);
addQ("op","tme",[
  ["Welche Struktur blutet bei zu tiefer Präparation hinter dem Rektum?",["A. rectalis superior","Präsakraler Venenplexus","V. cava","A. iliaca externa"],1,"Daher in der Holy Plane bleiben."],
  ["Wann PME statt TME?",["Unteres Drittel","Oberes Rektumdrittel","Mittleres Drittel","Analkanal"],1,"Oberes Drittel: partielle mesorektale Exzision."]]);
addQ("op","stoma",[
  ["Durch welchen Muskel wird ein Stoma ausgeleitet?",["M. obliquus externus","M. rectus abdominis","M. transversus","M. psoas"],1,"Weniger Hernien und Prolaps."],
  ["Wie wird ein Ileostoma angelegt?",["Hautnivellig","Prominent (etwa 2 cm)","Versenkt","Mit Netz"],1,"Schutz der Haut vor aggressivem Sekret."]]);
addQ("op","gastrektomie",[
  ["Standardrekonstruktion nach Gastrektomie?",["Billroth I","Roux-Y","Keine","Koloninterponat"],1,"Roux-Y verhindert galligen Reflux."],
  ["Routinemäßige Splenektomie bei Gastrektomie?",["Ja","Nein, vermeiden","Nur bei Frauen","Nur bei D1"],1,"Mehr Komplikationen ohne onkologischen Vorteil."]]);
addQ("op","oesophagektomie",[
  ["Welche Arterie versorgt den Magenschlauch?",["A. gastrica sinistra","A. gastroepiploica dextra","A. lienalis","A. hepatica propria"],1,"Muss erhalten bleiben."],
  ["Häufigste Komplikation nach Ösophagektomie?",["Wundinfektion","Pneumonie/pulmonale Komplikationen","Harnwegsinfekt","Thrombose"],1,"Atemtherapie und Mobilisation sind zentral."]]);
addQ("op","fundoplicatio",[
  ["Unterschied Nissen und Toupet?",["Nissen 180°, Toupet 360°","Nissen 360°, Toupet 270° hinten","Beide 360°","Toupet vorn 90°"],1,"Toupet: hintere Teilmanschette."],
  ["Häufige frühe Nebenwirkung?",["Ikterus","Vorübergehende Dysphagie","Durchfall","Inkontinenz"],1,"Meist vorübergehend."]]);
addQ("op","whipple",[
  ["Was prüfen Sie vor dem Absetzen der A. gastroduodenalis?",["Pankreasgang","Durchblutung der Leber (Probeklemmen)","Gallefluss","Darmmotilität"],1,"Bei Truncusstenose hängt die Leber an der GDA."],
  ["Was bedeutet Sentinel Bleeding?",["Harmlose Blutung","Warnblutung vor Arrosionsblutung","Blutung aus Trokar","Menstruation"],1,"Sofort CT-Angio und Intervention."]]);
addQ("op","lichtenstein",[
  ["Welcher Nerv liegt direkt unter der Externusaponeurose auf dem Samenstrang?",["N. femoralis","N. ilioinguinalis","N. obturatorius","N. vagus"],1,"Beim Spalten schonen."],
  ["Wofür ist Lichtenstein besonders geeignet?",["Rezidiv nach TAPP","Beidseitige Hernie","Frau mit Verdacht auf Femoralhernie","Inkarzeration mit Ileus immer"],0,"Durch unvernarbtes Gewebe von vorn."]]);
addQ("op","tapp",[["Was ist die Corona mortis?",["Nerv","Gefäßverbindung zur A. obturatoria über dem Schambein","Lymphknoten","Teil des Leistenbands"],1,"Starke Blutung bei Verletzung."]]);
addQ("op","tep",[
  ["Welcher Raum wird bei TEP genutzt?",["Bauchhöhle","Präperitonealer Raum ohne Eröffnung des Peritoneums","Retroperitoneum hinter der Niere","Subkutis"],1,"TEP bleibt außerhalb der Bauchhöhle."],
  ["Wann ist TAPP gegenüber TEP vorteilhaft?",["Immer","Bei Inkarzeration (Bauchhöhle einsehbar)","Bei Kindern","Nie"],1,"Darm kann beurteilt werden."]]);
addQ("op","thyreoidektomie",[
  ["Wo ist der N. recurrens besonders gefährdet?",["Am oberen Pol","Am Berry-Ligament","Am Isthmus","An der Haut"],1,"Und an der Kreuzung mit der A. thyroidea inferior."],
  ["Was ist bei Nachblutung mit Atemnot zu tun?",["CT","Wunde sofort eröffnen","Kalzium geben","Abwarten"],1,"Atemwegskompression – sofort entlasten."]]);

// Perioperativ
addQ("periop","eras",[["Magensonde nach kolorektaler Resektion?",["3 Tage belassen","Am OP-Ende entfernen","Bis Stuhlgang","Bis Entlassung"],1,"POMGAT: am Ende der Resektion entfernen."]]);
addQ("periop","abx",[["PAP bei laparoskopischer Cholezystektomie?",["Nein","Ja (A)","Nur bei Frauen","Nur über 80"],1,"Empfehlung 57, Grad A."]]);
addQ("periop","thrombose",[
  ["Mittleres Risiko, Heparin kontraindiziert. Beste mechanische Prophylaxe?",["Strümpfe","Intermittierende pneumatische Kompression","Keine","Bettruhe"],1,"IPK vor Strümpfen (A)."],
  ["Was gehört zur Virchow-Trias?",["Fieber, Ikterus, Schmerz","Stase, Endothelschaden, Hyperkoagulabilität","Blutung, Schock, Azidose","Ödem, Rötung, Schmerz"],1,"Grundlage des VTE-Risikos."]]);
addQ("periop","ernaehrung",[
  ["Klare Flüssigkeit vor Narkose bis?",["6 h","2 h","Mitternacht","12 h"],1,"Grad A."],
  ["Wann ergänzend parenteral ernähren?",["Sofort bei jeder OP","Wenn oral/enteral über 7 Tage unter 50 % des Bedarfs","Nie","Nur bei Kindern"],1,"Bzw. sofort, wenn enteral kontraindiziert."]]);
addQ("periop","drainagen",[
  ["Drainage nach kolorektaler Resektion?",["Immer","Soll nicht eingelegt werden (A)","Zwei Drainagen","Nur bei Frauen"],1,"POMGAT Grad A."],
  ["Hinweis auf Pankreasfistel in der Drainage?",["Klares Serum","Amylase deutlich über dem Serumwert","Kalium hoch","Glukose niedrig"],1,"Amylase in der Drainage."]]);
addQ("periop","wunde",[
  ["Haarentfernung vor OP?",["Rasieren","Nur wenn nötig, mit Clipper kürzen","Enthaarungscreme immer","Nie entfernen"],1,"Rasieren erhöht Infektionen."],
  ["Oberflächliche Wundinfektion – Therapie?",["Antibiotika allein","Wunde eröffnen und spülen","Abwarten","Neue Naht"],1,"Antibiotika nur bei Ausbreitung."]]);
addQ("periop","stomaversorgung",[
  ["Häufigste Spätkomplikation eines Stomas?",["Nekrose","Parastomale Hernie","Blutung","Retraktion am 1. Tag"],1,"Sehr häufig."],
  ["Was droht beim Ileostoma mit High Output?",["Hyperkaliämie","Austrocknung und Elektrolytverlust","Obstipation","Ileus"],1,"Flüssigkeit und Elektrolyte ersetzen."]]);
addQ("periop","aufklaerung",[
  ["Welche Form verlangt § 630e BGB für die Aufklärung?",["Nur schriftlich","Mündlich (ergänzend Textform möglich)","Per E-Mail","Telefonisch genügt immer"],1,"Das Gespräch ist entscheidend."],
  ["Was bekommt der Patient nach der Aufklärung?",["Nichts","Abschriften der unterschriebenen Unterlagen","Eine Rechnung","Nur den OP-Termin"],1,"§ 630e Abs. 2 BGB."]]);

// Scores
addQ("score","tnm",[["Was bedeutet R1?",["Kein Resttumor","Mikroskopischer Resttumor","Makroskopischer Resttumor","Rezidiv"],1,"R0 kein, R1 mikroskopisch, R2 makroskopisch."]]);
addQ("score","clavien",[["Tod infolge einer Komplikation – Clavien-Dindo?",["IVb","V","IIIb","IVa"],1,"Grad V."]]);
addQ("score","alvarado",[["Was bedeutet das M in MANTRELS?",["Murphy","Migration des Schmerzes","Meteorismus","Mesenterium"],1,"Schmerzwanderung in den rechten Unterbauch."]]);
addQ("score","hinchey",[
  ["Hinchey III?",["Perikolischer Abszess","Eitrige generalisierte Peritonitis","Kotige Peritonitis","Beckenabszess"],1,"IV = kotig."],
  ["Was erfasst Hinchey nicht?",["Abszess","Unkomplizierte Divertikulitis","Peritonitis","Perforation"],1,"Nur die komplizierte (perforierte) Form."]]);
addQ("score","cdd",[["CDD 3b?",["Akute Perforation","Rezidivierende Divertikulitis ohne Komplikationen","Divertikelblutung","Mikroabszess"],1,"OP-Entscheidung nach Lebensqualität."]]);
addQ("score","tokyo",[["Was braucht es für eine gesicherte Cholezystitis nach TG18?",["Nur Fieber","Lokal + systemisch + Bildgebung","Nur Sonografie","Nur Labor"],1,"A + B + C."]]);
addQ("score","forrest",[
  ["Forrest Ib?",["Spritzende Blutung","Sickerblutung","Sichtbarer Gefäßstumpf","Fibrinbelag"],1,"Aktive Sickerblutung."],
  ["Welches Stadium braucht keine spezifische Blutstillung?",["Ia","IIa","III","Ib"],2,"III: fibrinbelegt ohne Blutungszeichen."]]);
addQ("score","atlanta",[
  ["Anhaltendes Organversagen über 48 h – Schweregrad?",["Leicht","Mittelschwer","Schwer","Nicht klassifizierbar"],2,"Revidierte Atlanta-Klassifikation."],
  ["Abgekapselte Ansammlung mit Nekrose nach 4 Wochen?",["Pseudozyste","Walled-off Necrosis","Akute Flüssigkeitsansammlung","Abszess"],1,"WON."]]);
addQ("score","childpugh",[
  ["Child-Pugh C – Punkte?",["5–6","7–9","10–15","über 20"],2,"C = 10–15."],
  ["Welches Kriterium gehört nicht zu Child-Pugh?",["Bilirubin","Kreatinin","Albumin","Aszites"],1,"Kreatinin gehört zum MELD."]]);
addQ("score","meld",[
  ["MELD-Laborwerte?",["Bilirubin, INR, Kreatinin","Albumin, AST, ALT","CRP, Leukozyten, Laktat","Natrium, Kalium, Chlorid"],0,"Klassischer MELD."],
  ["Wofür wird der MELD vor allem genutzt?",["Appendizitis","Organzuteilung Lebertransplantation","Hernienklassifikation","Thromboserisiko"],1,"Und Risiko von Operationen bei Zirrhose."]]);
addQ("score","siewert",[["AEG I – Tumorzentrum?",["2–5 cm unter der Kardia","1–5 cm oberhalb der Kardia","An der Papille","Im Pylorus"],1,"Distaler Ösophagus, oft Barrett."]]);
addQ("score","bismuth",[
  ["Bismuth IV?",["Unterhalb der Gabel","Beide Hepatikusäste bzw. multifokal","Nur rechter Ast","Nur Gabel"],1,"Oft nicht resektabel."],
  ["Bismuth II?",["Erreicht die Hepatikusgabel","Unterhalb der Gabel","Rechter Ast","Linker Ast"],0,"Typ II = Gabel."]]);
addQ("score","ehs",[
  ["EHS Leistenhernie M3?",["Mediale Hernie, Pforte über 3 cm","Laterale Hernie 3 cm","Femoral","Rezidiv"],0,"M = medial (direkt), 3 = über 3 cm."],
  ["EHS Narbenhernie W3?",["Unter 4 cm","4–10 cm","Über 10 cm","Lateral"],2,"Breite der Lücke."]]);
addQ("score","goligher",[
  ["Goligher II?",["Nur proktoskopisch sichtbar","Prolaps, zieht sich selbst zurück","Manuell reponierbar","Dauerhaft vorgefallen"],1,"Grad II."],
  ["Bevorzugte Therapie Grad II?",["Stapler-Hämorrhoidopexie","Gummibandligatur","Milligan-Morgan","Keine"],1,"Grad B."]]);
