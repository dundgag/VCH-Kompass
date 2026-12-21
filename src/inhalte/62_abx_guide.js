// Antibiotika-Guide: kalkulierte Therapie nach Erkrankung (übersichtliche Kartenansicht mit Filter)
(function(){
  const i = PERIOP.findIndex(e=>e.id==="abx");
  PERIOP.splice(i+1,0, plan("abx-therapie","Antibiotika-Guide: Therapie nach Erkrankung"));
  const st=document.createElement("style"); st.textContent=`
.abxreg{display:grid;gap:6px;margin:4px 0 10px}
.abxreg div{display:flex;gap:10px;align-items:flex-start;font-size:14.5px;line-height:1.35}
.rg{flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:24px;padding:0 6px;border-radius:7px;font-weight:800;font-size:13px;color:#fff}
.rg-A{background:#56642f}.rg-B{background:#a8842a}.rg-C{background:#9b3b2e}.rg-D{background:#6a2c5a}.rg-P{background:#2f5f73}.rg-F{background:#5b5b5b}
.abxf{display:flex;gap:6px;overflow-x:auto;padding:2px 0 10px;margin:0 -2px;-webkit-overflow-scrolling:touch;scrollbar-width:none}
.abxf::-webkit-scrollbar{display:none}
.abxf button{flex-shrink:0;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:6px 12px;font-weight:600;font-size:14px;line-height:1;font-family:inherit;cursor:pointer}
.abxf button.on{background:var(--accent);border-color:var(--accent);color:#1b1f12}
.abxg{font-size:12px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--muted);margin:14px 2px 6px}
.abxd{background:var(--card);border:1px solid var(--line);border-radius:12px;margin-bottom:8px;overflow:hidden}
.abxd>summary{list-style:none;display:flex;align-items:center;gap:8px;padding:12px;cursor:pointer;min-height:48px}
.abxd>summary::-webkit-details-marker{display:none}
.abxd .nm{flex:1;font-weight:700;font-size:16px;line-height:1.25}
.abxd .nd{display:flex;flex-direction:column;gap:3px;align-items:flex-end}
.abxd .chev{font-size:22px;color:var(--muted);transition:transform .15s;margin-left:2px}
.abxd[open] .chev{transform:rotate(90deg)}
.abxd[open]>summary{border-bottom:1px solid var(--line)}
.abxd .bd{padding:4px 12px 10px}
.abxs{padding:10px 0;border-bottom:1px dashed var(--line)}
.abxs:last-of-type{border-bottom:0}
.abxln{display:inline-block;margin-top:6px;font-size:14px;font-weight:600;color:var(--brand2)}
.abxs .top{display:flex;gap:8px;align-items:flex-start;justify-content:space-between}
.abxs .sit{font-weight:600;font-size:15px;line-height:1.3}
.abxs .sit a{color:inherit;text-decoration:underline;text-decoration-color:var(--muted);text-underline-offset:3px}
.need{flex-shrink:0;font-size:12px;font-weight:700;border-radius:6px;padding:3px 7px;white-space:nowrap}
.need-nein{background:var(--line);color:var(--ink)}.need-ja{background:#56642f;color:#fff}.need-breit{background:#9b3b2e;color:#fff}.need-kann{background:#a8842a;color:#1b1f12}
.abxs .what{margin-top:6px;font-size:14.5px;line-height:1.4}
.abxs .meta{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;align-items:center}
.abxs .dau{font-size:13px;font-weight:600;border:1px solid var(--accent);color:var(--ink);border-radius:6px;padding:2px 7px}
.abxq{font-size:12px;color:var(--muted)}
.abxs .rg{cursor:pointer;border:0;font-family:inherit}
.abxs .rgx{display:none;margin-top:8px;font-size:13.5px;line-height:1.4;background:var(--bg);border-radius:8px;padding:8px 10px}
.abxs .rgx.show{display:block}
.abxhint{font-size:13px;color:var(--muted);margin:-4px 2px 8px}
`; document.head.appendChild(st);
  // Filter per Event-Delegation, weil die Seite per innerHTML entsteht
  document.addEventListener("click",ev=>{
    const b=ev.target.closest(".abxf button"); if(!b) return;
    const g=b.dataset.g; b.parentNode.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));
    document.querySelectorAll("[data-abxg]").forEach(el=>{ el.style.display = (g==="alle"||el.dataset.abxg===g) ? "" : "none"; });
  });
  document.addEventListener("click",ev=>{
    const r=ev.target.closest(".abxs button.rg"); if(!r) return;
    const box=r.closest(".abxs").querySelector(".rgx"), k=r.dataset.k;
    if(box.classList.contains("show") && box.dataset.k===k){ box.classList.remove("show"); return; }
    box.dataset.k=k; box.innerHTML=`<b>${k} – ${ABX_REG[k][0]}:</b> ${ABX_REG[k][1]}`; box.classList.add("show");
  });
})();

// Bausteine (Regime) – einmal erklärt, auf den Karten nur als Kürzel
const ABX_REG = {
  A:["Ambulant erworben, lokal","Cefuroxim, Cefotaxim oder Ceftriaxon (alternativ Ciprofloxacin), jeweils plus Metronidazol; oder Ampicillin/Sulbactam"],
  B:["Ambulant erworben, schwer oder diffus","Piperacillin/Tazobactam oder Ertapenem; Alternativen: Moxifloxacin, Tigecyclin, Ceftriaxon oder Cefepim plus Metronidazol"],
  C:["Nosokomial, postoperativ","Imipenem, Meropenem, Ertapenem oder Tigecyclin; tertiär oder im Schock ggf. plus Pseudomonas-wirksame Substanz, bei Bedarf Linezolid"],
  D:["ESBL-Risiko","Ceftolozan/Tazobactam oder Ceftazidim/Avibactam, jeweils plus Metronidazol"],
  P:["Gut pankreasgängig","Carbapeneme, Chinolone (Ciprofloxacin, Moxifloxacin), Piperacillin/Tazobactam, Tigecyclin; Aminoglykoside dringen schlecht ein"],
  F:["Candida","Instabil oder Azol-vorbehandelt: Echinocandin; stabil und empfindlich: Fluconazol; mindestens 14 Tage; keine Routine-Prophylaxe"]
};
const rg = k => `<span class="rg rg-${k}" title="${ABX_REG[k][0]}">${k}</span>`;
const NEED = {nein:"keine AB",kann:"AB optional",ja:"Antibiotika",breit:"breit, sofort"};

// Pro Erkrankung: [Gruppe, Name, Kapitel-Link [typ,id] oder null, Situationen]
// Situation: [Situation, Bedarf, Bausteine, Text, Dauer, Quelle]
const ABX_DIS = [
  ["Appendix","Akute Appendizitis",["k","appendizitis"],[
    ["Unkompliziert, mit OP","ja",["A"],"Sofort nach Diagnose beginnen.","einmalig perioperativ","S1 Appendizitis"],
    ["Unkompliziert, konservativ","ja",["A"],"Antibiotika allein möglich, OP aber wirksamer. Nicht bei Appendikolith.","nach Hausstandard","S1 Appendizitis"],
    ["Perforation, Abszess, Peritonitis","ja",["A","B"],"Nach der OP fortsetzen; Abszess: Antibiotika plus Drainage.","etwa 3–5 Tage","S1 Appendizitis, PEG"]]],
  ["Galle","Akute Cholezystitis",["k","cholezystolithiasis"],[
    ["Unkompliziert","kann",[],"Kein sicherer Beleg für Antibiotika; frühe Cholezystektomie.","nach OP beenden (TG18: Grad I/II binnen 24 h)","S3 Galle, TG18"],
    ["Mit Sepsis, Abszess oder Perforation","ja",["A","B"],"Sofort beginnen (A).","4–7 Tage nach Sanierung","S3 Galle, TG18"]]],
  ["Galle","Akute Cholangitis und ERC",["k","choledocholithiasis"],[
    ["Akute Cholangitis","ja",["A","B"],"Sofort; ERC mit Papillotomie innerhalb von 24 h, im Schock sofort drainieren.","4–7 Tage nach Drainage","S3 Galle, TG18"],
    ["Elektive ERC","nein",[],"Keine Prophylaxe (A); Antibiotika nur bei unvollständiger Gangsanierung.","","S3 Galle"]]],
  ["Kolon","Divertikulitis",["k","divertikulitis"],[
    ["CDD 1b ohne Risikofaktoren","kann",[],"Antibiotika können bei engmaschiger Kontrolle entfallen (0).","","S3 Divertikel"],
    ["CDD 1b mit Risikofaktoren","ja",["A"],"Immunsuppression, schwere Begleiterkrankung, deutliche Entzündung: eher stationär.","nach Verlauf","S3 Divertikel"],
    ["CDD 2a/2b (Abszess)","ja",["A"],"Antibiotika (B); ab etwa 3 cm Drainage erwägen.","nach Verlauf","S3 Divertikel"],
    ["CDD 2c (Perforation, Peritonitis)","breit",["B"],"Notfall-OP innerhalb von 6 h plus Antibiotika.","nach PEG-Stufe","S3 Divertikel, PEG"]]],
  ["Notfall","Sekundäre Peritonitis",["k","peritonitis"],[
    ["Ambulant erworben","ja",["A","B"],"Lokal Baustein A, schwer oder diffus Baustein B. Enterokokken nur bei bekannter Kolonisation.","1–5 Tage (PEG-Stufe)","PEG"],
    ["Tertiär oder septischer Schock","breit",["C","D","F"],"Ohne Ansprechen nach 7–10 Tagen absetzen und neu Proben gewinnen.","7–10 Tage","PEG"]]],
  ["Notfall","Ulkusperforation",["notfall","perforation"],[
    ["Perforiertes Ulkus","breit",["B","F"],"Breit und früh, Kulturen auf Bakterien und Pilze; Antimykotika nur bei hohem Risiko.","3–5 Tage","WSES 2020"]]],
  ["Notfall","Anastomoseninsuffizienz",["notfall","insuffizienz"],[
    ["Postoperative Peritonitis","breit",["C","D"],"Nosokomial: Baustein C; bei ESBL-Risiko Baustein D.","7–10 Tage","PEG"]]],
  ["Notfall","Akute Mesenterialischämie",["notfall","mesenterialischaemie"],[
    ["Akute Mesenterialischämie","ja",[],"Antibiotika (Klasse I) plus Heparin; Revaskularisation vor Resektion.","nach Verlauf","ESVS"]]],
  ["Notfall","Varizenblutung",["notfall","ogib"],[
    ["Ösophagus- oder Fundusvarizen","ja",[],"Antibiotika vor der Endoskopie, zusammen mit vasoaktiver Substanz.","3–7 Tage","S2k GI-Blutung"]]],
  ["Pankreas","Akute Pankreatitis",["k","pankreatitis-akut"],[
    ["Ohne Infektion (auch nekrotisierend)","nein",[],"Keine Prophylaxe.","","S3 Pankreatitis"],
    ["Infizierte Nekrose, Cholangitis, Abszess","ja",["P"],"Erst bei Verdacht auf Infektion; Step-up mit Drainage.","nach Verlauf","PEG, S3 Pankreatitis"]]],
  ["Prokto","Analabszess",["k","fistel"],[
    ["Nach Drainage","nein",[],"Keine Routine-Antibiotika. Ausnahmen: Immunsuppression, ausgedehnte Weichteilinfektion, systemische Zeichen.","","S3 Analabszess"]]],
  ["Prokto","Hämorrhoiden-OP",["k","haemorrhoiden"],[
    ["Operation","nein",[],"Keine routinemäßige Prophylaxe (A), kein Routine-Metronidazol.","","S3 Hämorrhoiden"]]]
];
const ABX_GROUPS = [["Appendix","Appendix"],["Galle","Galle"],["Kolon","Kolon"],["Notfall","Peritonitis & Notfälle"],["Pankreas","Pankreas"],["Prokto","Prokto"]];
const NEED_ORDER = ["nein","kann","ja","breit"];
const needRange = items => { const n=[...new Set(items.map(i=>i[1]))].sort((a,b)=>NEED_ORDER.indexOf(a)-NEED_ORDER.indexOf(b));
  return n.length===1 ? `<span class="need need-${n[0]}">${NEED[n[0]]}</span>` : `<span class="need need-${n[0]}">${NEED[n[0]]}</span><span class="need need-${n[n.length-1]}">${NEED[n[n.length-1]]}</span>`; };

const abxSit = ([sit,need,regs,txt,dau,q]) => `<div class="abxs">
  <div class="top"><div class="sit">${sit}</div><span class="need need-${need}">${NEED[need]}</span></div>
  <div class="what">${txt}</div>
  <div class="meta">${regs.map(k=>`<button class="rg rg-${k}" data-k="${k}" aria-label="Baustein ${k}: ${ABX_REG[k][0]}">${k}</button>`).join("")}${dau?`<span class="dau">Dauer: ${dau}</span>`:""}<span class="abxq">${q}</span></div>
  <div class="rgx"></div></div>`;
const abxDis = ([g,name,ln,items]) => `<details class="abxd">
  <summary><span class="nm">${name}</span><span class="nd">${needRange(items)}</span><span class="chev">›</span></summary>
  <div class="bd">${items.map(abxSit).join("")}${ln?`<a class="abxln" href="#/${ln[0]}/${ln[1]}">Zum Kapitel ${name} ›</a>`:""}</div></details>`;

fill("periop","abx-therapie",{
  syn:["Antibiotika","Antibiose","kalkulierte Therapie","Peritonitis","Cholangitis","Metronidazol","Piperacillin/Tazobactam","Ceftriaxon","Ertapenem","Meropenem","ESBL","Candida","Therapiedauer"],
  labels:{inhalt:"Nach Erkrankung"},
  s:{
    kurz:`<ul>
      <li><b>Fokussanierung zuerst</b>, Antibiotika früh (bei Sepsis sofort), vorher Kulturen.</li>
      <li><b>Kurz behandeln</b> nach erfolgreicher Sanierung (PEG): lokal ohne Risiko <b>1 Tag</b> · lokale Peritonitis <b>3 Tage</b> · ausgedehnt/Risiko <b>5 Tage</b> · nosokomial/Schock <b>7–10 Tage</b>.</li>
      <li><b>Deeskalieren</b>, sobald die Kultur da ist. Dosis nach Fachinformation und Nierenfunktion.</li>
    </ul>`,
    inhalt:`<div class="abxf"><button class="on" data-g="alle">Alle</button>${ABX_GROUPS.map(([g,n])=>`<button data-g="${g}">${n}</button>`).join("")}</div><p class="abxhint">Erkrankung antippen zum Aufklappen. Tipp auf ein Kürzel (A, B, C …) zeigt die Präparate.</p>`+
      ABX_GROUPS.map(([g,n])=>`<div data-abxg="${g}"><div class="abxg">${n}</div>${ABX_DIS.filter(r=>r[0]===g).map(abxDis).join("")}</div>`).join("")+
      `<div class="abxg">Alle Bausteine</div><div class="abxreg">${Object.entries(ABX_REG).map(([k,[n,t]])=>`<div>${rg(k)}<span><b>${n}:</b> ${t}</span></div>`).join("")}</div>`+
      `<p class="abxq" style="margin-top:4px;line-height:2">Legende: <span class="need need-nein">keine AB</span> <span class="need need-kann">AB optional</span> nur bei Risiko <span class="need need-ja">Antibiotika</span> <span class="need need-breit">breit, sofort</span></p>`+
      H.studie("STOP-IT (Sawyer RG et al., N Engl J Med 2015): Nach adäquater Fokussanierung waren etwa 4 Tage Antibiotika einer längeren Gabe nicht unterlegen.")+
      H.unsicher("Präparate sind Beispiele aus den Leitlinien. Maßgeblich sind lokale Resistenzlage und Hausstandard (ABS-Team). Die PEG-Leitlinie von 2018 ist abgelaufen, eine Neufassung habe ich nicht gefunden. Die Dauerangaben der Tokyo Guidelines 2018 stammen aus Zusammenfassung und Sekundärquellen. Für Leberabszess und Netzinfektion gibt es keine deutsche Leitlinienempfehlung: Drainage und Therapie nach Kultur."),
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
