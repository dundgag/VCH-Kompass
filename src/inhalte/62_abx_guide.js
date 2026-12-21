// Antibiotika-Guide: kalkulierte Therapie nach Erkrankung
(function(){
  const i = PERIOP.findIndex(e=>e.id==="abx");
  PERIOP.splice(i+1,0, plan("abx-therapie","Antibiotika-Guide: Therapie nach Erkrankung"));
})();

const ABXK = rows => `<div class="abxk">${rows.map(([sit,ab,d])=>`<div class="abxc"><div class="abxs">${sit}</div><div>${ab}</div>${d&&d!=="–"?`<div class="abxd">Dauer: ${d}</div>`:""}</div>`).join("")}</div>`;
(function(){ const st=document.createElement("style"); st.textContent=
  ".abxk{display:grid;gap:8px;margin:6px 0 12px}.abxc{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--brand2);border-radius:10px;padding:10px 12px;font-size:15px}"+
  ".abxs{font-weight:700;margin-bottom:4px}.abxd{display:inline-block;margin-top:6px;font-size:13px;font-weight:600;background:var(--accent);color:#1b1f12;border-radius:6px;padding:2px 8px}";
  document.head.appendChild(st); })();
const L_ = (t,i,x)=>H.link(t,i,x);
const PEG_AMB = "Lokal: Cefuroxim, Cefotaxim oder Ceftriaxon (alternativ Ciprofloxacin), jeweils plus Metronidazol; oder Ampicillin/Sulbactam. Schwer: Piperacillin/Tazobactam oder Ertapenem.";

fill("periop","abx-therapie",{
  syn:["Antibiotika","Antibiose","kalkulierte Therapie","Peritonitis","Cholangitis","Metronidazol","Piperacillin/Tazobactam","Ceftriaxon","Ertapenem","Meropenem","ESBL","Candida","Therapiedauer"],
  s:{
    kurz:`<ul>
      <li><b>Fokussanierung zuerst:</b> Ohne Drainage, Naht oder Resektion heilt eine intraabdominelle Infektion durch Antibiotika allein meist nicht.</li>
      <li><b>Früh beginnen</b> (bei Sepsis sofort), vorher Blutkulturen und intraoperativ Abstriche.</li>
      <li><b>Ambulant erworben:</b> Cephalosporin plus Metronidazol oder Ampicillin/Sulbactam; schwer: Piperacillin/Tazobactam oder Ertapenem.</li>
      <li><b>Nosokomial / postoperativ:</b> breiter (z. B. Carbapenem); bei ESBL Ceftolozan/Tazobactam oder Ceftazidim/Avibactam plus Metronidazol.</li>
      <li><b>Kurz behandeln:</b> nach erfolgreicher Sanierung je nach Schwere 1 bis 5 Tage; nosokomial oder im septischen Schock 7–10 Tage.</li>
      <li><b>Deeskalieren</b>, sobald die Kultur vorliegt. Dosis nach Fachinformation, Nieren- und Leberfunktion.</li>
    </ul>`+
    H.unsicher("Präparate sind Beispiele aus den Leitlinien. Maßgeblich sind die lokale Resistenzlage und der Antibiotika-Standard des Hauses (ABS-Team). Die PEG-Leitlinie von 2018 ist abgelaufen; eine Neufassung habe ich nicht gefunden."),
    inhalt:
      `<div class="group-title">Therapiedauer nach Fokussanierung (PEG)</div>`+
      H.tbl(["Stufe","Situation","Dauer"],[
        ["1","Lokal begrenzt, keine Risikofaktoren","1 Tag"],
        ["2","Lokale Peritonitis","3 Tage"],
        ["3","Ausgedehnter oder mit Risikofaktoren","5 Tage"],
        ["4","Nosokomial, instabil oder septischer Schock","7–10 Tage; ohne Ansprechen nach 7–10 Tagen absetzen und neu Proben gewinnen"]
      ])+
      H.studie("STOP-IT (Sawyer RG et al., N Engl J Med 2015): Nach adäquater Fokussanierung waren etwa 4 Tage Antibiotika einer längeren Gabe bis zum Abklingen der Zeichen nicht unterlegen.")+

      `<div class="group-title">Appendix</div>`+
      ABXK([
        [L_("k","appendizitis","Unkomplizierte Appendizitis")+", Appendektomie","Sofort nach Diagnose; Auswahl nach Hausstandard (ambulant erworben, siehe oben)","Einmalig perioperativ"],
        ["Unkompliziert, konservativ","Antibiotika allein möglich; nicht bei Appendikolith","Nach Hausstandard"],
        ["Perforation, Abszess, Peritonitis","Nach der OP fortsetzen; Abszess: Antibiotika plus Drainage","Kurz, nach PEG-Stufe (etwa 3–5 Tage)"]
      ])+

      `<div class="group-title">Gallenblase und Gallenwege</div>`+
      ABXK([
        [L_("k","cholezystolithiasis","Akute Cholezystitis")+", unkompliziert","Kein sicherer Beleg für Antibiotika; frühe Cholezystektomie","Nach der OP meist beenden (TG18: Grad I/II innerhalb von 24 h)"],
        ["Cholezystitis mit Sepsis, Abszess, Perforation","Sofort (S3 Galle, A)","4–7 Tage nach Fokussanierung (TG18)"],
        [L_("k","choledocholithiasis","Akute Cholangitis"),"Sofort; ERC mit Papillotomie innerhalb von 24 h, im Schock sofort drainieren","4–7 Tage nach Drainage (TG18)"],
        ["Elektive ERC","Keine Prophylaxe (A); bei unvollständiger Gangsanierung aber Antibiotika","–"]
      ])+

      `<div class="group-title">Kolon</div>`+
      ABXK([
        [L_("k","divertikulitis","Divertikulitis CDD 1b")+" ohne Risikofaktoren","Können bei engmaschiger Kontrolle entfallen (0)","–"],
        ["CDD 1b mit Risikofaktoren (Immunsuppression, schwere Begleiterkrankung, deutliche Entzündung)","Antibiotika, eher stationär","Nach Verlauf"],
        ["CDD 2a/2b (Abszess)","Antibiotika (B); ab etwa 3 cm Drainage erwägen","Nach Verlauf und Drainage"],
        ["CDD 2c (Perforation, Peritonitis)","Notfall-OP plus Antibiotika wie ambulant erworbene Peritonitis","Nach PEG-Stufe"]
      ])+

      `<div class="group-title">Peritonitis und Notfälle</div>`+
      ABXK([
        [L_("k","peritonitis","Sekundäre Peritonitis")+", ambulant erworben",PEG_AMB+" Diffus: Piperacillin/Tazobactam, Moxifloxacin, Tigecyclin, Ertapenem oder Ceftriaxon/Cefepim plus Metronidazol.","Nach PEG-Stufe (1–5 Tage)"],
        [L_("notfall","perforation","Ulkusperforation"),"Breit und früh, Kulturen (Bakterien, Pilze); Antimykotika nur bei hohem Risiko (WSES)","3–5 Tage"],
        [L_("notfall","insuffizienz","Anastomoseninsuffizienz")+", postoperative Peritonitis","Nosokomial: Imipenem, Meropenem, Ertapenem oder Tigecyclin; bei ESBL Ceftolozan/Tazobactam oder Ceftazidim/Avibactam plus Metronidazol","7–10 Tage"],
        ["Tertiäre Peritonitis, septischer Schock","Meropenem, Imipenem oder Tigecyclin (ggf. plus Pseudomonas-wirksame Substanz), bei Bedarf plus Linezolid","7–10 Tage"],
        [L_("notfall","mesenterialischaemie","Akute Mesenterialischämie"),"Antibiotika (ESVS, Klasse I)","Nach Verlauf"],
        [L_("notfall","ogib","Varizenblutung"),"Antibiotika vor der Endoskopie","3–7 Tage"]
      ])+
      `<p>Enterokokken nur bei bekannter Kolonisation gezielt abdecken; Aminoglykoside sind keine Mittel der ersten Wahl mehr (PEG).</p>`+

      `<div class="group-title">Pankreas</div>`+
      ABXK([
        [L_("k","pankreatitis-akut","Akute Pankreatitis"),"Keine prophylaktischen Antibiotika, auch nicht bei Nekrose","–"],
        ["Verdacht auf infizierte Nekrose, Cholangitis, Abszess","Gut pankreasgängig: Carbapeneme, Chinolone (Ciprofloxacin, Moxifloxacin), Piperacillin/Tazobactam, Tigecyclin; Aminoglykoside dringen schlecht ein","Nach Verlauf und Intervention"]
      ])+

      `<div class="group-title">Proktologie</div>`+
      ABXK([
        [L_("k","fistel","Analabszess"),"Nach ausreichender Drainage keine Routine-Antibiotika; Ausnahmen: Immunsuppression, ausgedehnte Weichteilinfektion, systemische Zeichen","–"],
        [L_("k","haemorrhoiden","Hämorrhoiden-OP"),"Keine routinemäßige Prophylaxe (A), kein Routine-Metronidazol","–"]
      ])+

      `<div class="group-title">Pilze (Candida)</div>`+
      H.tbl(["Situation","Antimykotikum"],[
        ["Instabil oder Azol-Vorbehandlung","Echinocandin (Anidulafungin, Caspofungin, Micafungin)"],
        ["Stabil, Azol-empfindlicher Stamm","Fluconazol möglich"],
        ["Dauer","Mindestens 14 Tage"],
        ["Prophylaxe","Keine routinemäßige Fluconazol-Prophylaxe"]
      ])+
      H.unsicher("Die Dauerangaben der Tokyo Guidelines 2018 stammen aus der Zusammenfassung und Sekundärquellen, da der Volltext nicht abrufbar war. Für Leberabszess und Netzinfektion gibt es keine deutsche Leitlinienempfehlung; hier gelten Drainage und Therapie nach Kultur."),
    stimmt:H.stimmt("Antibiotika bis das CRP normal ist","stimmt nicht","Nach erfolgreicher Fokussanierung reicht meist eine kurze Therapie (PEG-Stufen 1–3: 1–5 Tage).")+
      H.stimmt("Jede Pankreatitis braucht Antibiotika","stimmt nicht","Keine Prophylaxe; erst bei Verdacht auf Infektion.")+
      H.stimmt("Nach Abszessspaltung immer Antibiotika","stimmt nicht","Nach ausreichender Drainage nicht routinemäßig.")+
      H.stimmt("Bei Peritonitis immer Fluconazol dazu","stimmt nicht","Keine routinemäßige antimykotische Prophylaxe; Antimykotika nur bei Hochrisiko oder Nachweis."),
    pruefung:`<ul><li>Kalkulierte Therapie bei ambulant erworbener sekundärer Peritonitis – und wie lange?</li><li>Was ändert sich bei postoperativer Peritonitis nach Anastomoseninsuffizienz?</li><li>Wann brauchen Cholezystitis, Divertikulitis und Pankreatitis Antibiotika – und wann nicht?</li><li>Welche Antimykotika wann bei intraabdomineller Candida-Infektion?</li></ul>`
  },
  sources:[src("peg"), src("tg18"), src("appendizitis"), src("galle"), src("divertikel"), src("pankreatitis"), src("abszess"), src("haemorrhoiden"), src("wsesUlkus"), src("esvs"),
    {t:"Studie: Sawyer RG et al. Trial of Short-Course Antimicrobial Therapy for Intraabdominal Infection (STOP-IT). N Engl J Med 2015;372:1996–2005",u:"https://pubmed.ncbi.nlm.nih.gov/25992746/"}],
  links:[["periop","abx"],["k","peritonitis"],["notfall","insuffizienz"],["k","choledocholithiasis"],["k","divertikulitis"],["k","pankreatitis-akut"]],
  cards:[
    {q:"Ambulant erworbene, lokale sekundäre Peritonitis – kalkulierte Antibiose (PEG)?",a:"Cefuroxim/Cefotaxim/Ceftriaxon (oder Ciprofloxacin) plus Metronidazol, oder Ampicillin/Sulbactam."},
    {q:"Therapiedauer nach Fokussanierung – PEG-Stufen?",a:"1: 1 Tag; 2: 3 Tage; 3: 5 Tage; 4 (nosokomial/Schock): 7–10 Tage."},
    {q:"Postoperative Peritonitis mit ESBL-Risiko?",a:"Ceftolozan/Tazobactam oder Ceftazidim/Avibactam plus Metronidazol; alternativ Carbapenem."},
    {q:"Akute Cholangitis – Antibiotika wie lange?",a:"Sofort beginnen, ERC innerhalb 24 h; nach Drainage 4–7 Tage (TG18)."},
    {q:"Infizierte Pankreasnekrose – gut pankreasgängige Antibiotika?",a:"Carbapeneme, Chinolone, Piperacillin/Tazobactam, Tigecyclin."},
    {q:"Candida intraabdominell, instabil – Mittel der Wahl?",a:"Echinocandin; mindestens 14 Tage."}
  ],
  quiz:[
    {q:"Patient nach Sigmaresektion, Tag 5: Anastomoseninsuffizienz mit Peritonitis, Relaparotomie. Welche kalkulierte Antibiose passt?",o:["Cefuroxim plus Metronidazol","Carbapenem (z. B. Meropenem)","Ampicillin/Sulbactam oral","Keine, nur Spülung"],c:1,e:"Nosokomiale postoperative Peritonitis: breit, z. B. Carbapenem; bei ESBL-Risiko Ceftolozan/Tazobactam oder Ceftazidim/Avibactam plus Metronidazol."},
    {q:"Perforierte Appendizitis mit lokaler Peritonitis, Appendektomie erfolgreich. Antibiotika wie lange?",o:["Einmalig","Kurz, etwa 3–5 Tage","14 Tage","Bis Leukozyten normal"],c:1,e:"Nach adäquater Fokussanierung kurz (PEG-Stufen 2–3; STOP-IT etwa 4 Tage)."},
    {q:"Welche Aussage zu Antibiotika bei akuter nekrotisierender Pankreatitis stimmt?",o:["Prophylaxe senkt die Sterblichkeit","Keine Prophylaxe, erst bei Verdacht auf Infektion","Immer Aminoglykoside","Immer Fluconazol"],c:1,e:"Keine prophylaktischen Antibiotika; bei Infektion gut pankreasgängige Substanzen."}
  ]
});

// Verweis aus den Krankheitskapiteln auf den Guide
[["k","appendizitis"],["k","cholezystolithiasis"],["k","choledocholithiasis"],["k","divertikulitis"],["k","peritonitis"],["k","pankreatitis-akut"],["k","fistel"],
 ["notfall","perforation"],["notfall","insuffizienz"],["notfall","akutes-abdomen"],["notfall","mesenterialischaemie"],["op","appendektomie"],["periop","abx"]]
.forEach(([t,id])=>{
  const e=({k:KRANKHEITEN,notfall:NOTFAELLE,op:OPS,periop:PERIOP})[t].find(x=>x.id===id);
  if(!e) throw new Error("ABX-Link: "+t+"/"+id);
  if(!e.links.some(([a,b])=>a==="periop"&&b==="abx-therapie")) e.links.push(["periop","abx-therapie"]);
});
