// Karten und Fragen zu den nachgetragenen Empfehlungsgraden
function addC(id,cs){ const e=KRANKHEITEN.find(x=>x.id===id); if(!e) throw new Error("Karten: "+id); cs.forEach(([q,a])=>e.cards.push({q,a})); }

addC("crohn",[
  ["Crohn: Ileozäkalresektion oder Infliximab bei isoliertem Ileozäkalbefall und Steroidversagen?","Laut Leitlinie gleichwertig (Konsens, 4.14)."],
  ["Crohn: Postoperative Prophylaxe nach Ileozäkalresektion?","Ohne Risikofaktoren keine Erhaltungstherapie, Endoskopie nach 6 Monaten; mit Risikofaktoren Thiopurin oder Anti-TNF direkt postoperativ (B, 5.17)."],
  ["Crohn: Komplexe perianale Fistel – Primärtherapie?","Abszess ausschließen bzw. drainieren (A, 6.10), dann Infliximab (B, 6.3); sezernierende Fistel mit Faden drainieren."]]);
addC("colitis",[
  ["Colitis: Wann Kolektomie beim schweren Schub?","Bei Verschlechterung unter Rescue-Therapie (Konsens, 4.28); möglich, wenn nach 4–7 Tagen keine Besserung (0, 4.29)."],
  ["Colitis: Akute Pouchitis – Therapie?","Ciprofloxacin oder Metronidazol (A, 6.28); antibiotikarefraktär Budesonid (B, 6.30)."]]);
addC("ulkus",[
  ["H. pylori: Erstlinientherapie?","Bevorzugt Bismut-Quadrupeltherapie über mindestens 10 Tage (8.4)."],
  ["H. pylori: Wann Eradikationskontrolle?","Frühestens 4 Wochen nach Antibiotika und 2 Wochen nach PPI; Atemtest oder Stuhlantigen (8.9, 8.11)."],
  ["Magenulkus: Biopsien und Kontrolle?","Mindestens 8 Biopsien aus Grund und Rand; Kontrollendoskopie mit Biopsien nach 4–8 Wochen (6.2, 6.3)."]]);
addC("sd-ca",[
  ["PTC: Wann Thyreoidektomie statt Hemithyreoidektomie?","Über 1 cm, multifokal, familiär, extrathyreoidal, metastasiert oder aggressive Variante (B, 5.2)."],
  ["Follikuläres Karzinom minimal invasiv unter 4 cm ohne Angioinvasion?","Hemithyreoidektomie genügt, keine prophylaktische Lymphadenektomie, kein Radiojod (EK, 5.19, 5.20, 5.40)."],
  ["Neuromonitoring bei Schilddrüsenoperation?","Bei beidseitigem Eingriff soll IONM eingesetzt werden (A, 5.30)."]]);
addC("fistel",[
  ["Analfistel: Wann spalten?","Oberflächliche Fisteln spalten (A); transsphinktär über ein Drittel des Sphinkters nicht ohne Rekonstruktion spalten."],
  ["Analfistel: Sphinkterschonende Verfahren?","Verschiebelappen, bevorzugt Muskel-Mukosa (B); LIFT (0). Kein schneidender Faden."]]);

addQ("k","crohn",[
  ["Was soll vor konservativer Therapie eines perianalen Crohn-Abszesses geschehen?",["Sofortige Proktektomie","Abszess drainieren","Nur Antibiotika","Infliximab-Start ohne Drainage"],1,"Abszess ausschließen bzw. drainieren (Grad A, 6.10)."],
  ["Wann nach Ileozäkalresektion endoskopieren?",["Nach 4 Wochen","Nach 6–12 Monaten","Nur bei Beschwerden","Nach 5 Jahren"],1,"Endoskopie nach 6–12 Monaten (3.25); bei Prophylaxe nach 6 Monaten (5.17)."]]);
addQ("k","colitis",[
  ["Elektive Standardoperation bei Colitis ulcerosa?",["Subtotale Kolektomie mit Ileorektostomie","Restaurative Proktokolektomie mit J-Pouch","Hemikolektomie links","Segmentresektion"],1,"Restaurative Proktokolektomie ist Standard, J-Pouch Pouch der Wahl (B, 6.1, 6.3)."],
  ["Primärtherapie der akuten Pouchitis?",["Budesonid","Ciprofloxacin oder Metronidazol","Pouchexzision","Infliximab"],1,"Grad A, 6.28."]]);
addQ("k","ulkus",[
  ["Bevorzugte Erstlinie der H.-pylori-Eradikation?",["Triple-Therapie 7 Tage","Bismut-Quadrupeltherapie ≥ 10 Tage","PPI allein","Levofloxacin-Triple"],1,"Empfehlung 8.4."],
  ["Wie viele Biopsien mindestens aus einem Magenulkus?",["2","4","8","12"],2,"Mindestens 8 aus Grund und Rand (6.2)."]]);
addQ("k","sd-ca",[
  ["Papilläres Mikrokarzinom ohne Risikofaktoren bei 45-Jähriger – Optionen laut Leitlinie?",["Immer Thyreoidektomie mit Radiojod","Aktive Überwachung oder Hemithyreoidektomie","Laterale Neck Dissection","Nur Radiojod"],1,"Überwachung nach Aufklärung (EK, 5.13) oder Hemithyreoidektomie (EK, 5.14)."],
  ["Prophylaktische laterale Neck Dissection bei cN0-PTC?",["Immer","Nicht routinemäßig","Nur bei Frauen","Nur bei Mikrokarzinom"],1,"Keine routinemäßige prophylaktische laterale Dissektion (EK, 5.8)."]]);
addQ("k","fistel",[
  ["Welcher Faden soll bei Analfisteln nicht verwendet werden?",["Lockerer Drainagefaden","Schneidender Faden","Resorbierbarer Faden","Keiner"],1,"Der schneidende Faden birgt ein Inkontinenzrisiko."],
  ["Welche Bildgebung beurteilt den Schließmuskel bei Analfistel?",["Röntgen-Abdomen","Endosonografie","Koloskopie","Szintigrafie"],1,"Endosonografie (B, Empfehlung 3); MRT bei komplexen Fisteln."]]);
