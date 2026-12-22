// Antibiotika-Guide: konkrete Verordnungen (Substanz · Dosis · Intervall · Weg) pro Erkrankung und Situation
(function(){
  const i = PERIOP.findIndex(e=>e.id==="abx");
  PERIOP.splice(i+1,0, plan("abx-therapie","Antibiotika-Guide: Therapie nach Erkrankung"));
  const st=document.createElement("style"); st.textContent=`
.abxf{display:flex;gap:6px;overflow-x:auto;padding:2px 0 10px;margin:0 -2px;-webkit-overflow-scrolling:touch;scrollbar-width:none}
.abxf::-webkit-scrollbar{display:none}
.abxf button{flex-shrink:0;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:7px 12px;font-weight:600;font-size:14px;line-height:1;font-family:inherit;cursor:pointer}
.abxf button.on{background:var(--accent);border-color:var(--accent);color:#1b1f12}
.abxg{font-size:12px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--muted);margin:14px 2px 6px}
.abxhint{font-size:13px;color:var(--muted);margin:-4px 2px 8px}
.abxd{background:var(--card);border:1px solid var(--line);border-radius:12px;margin-bottom:8px;overflow:hidden}
.abxd>summary{list-style:none;display:flex;align-items:center;gap:8px;padding:12px;cursor:pointer;min-height:48px}
.abxd>summary::-webkit-details-marker{display:none}
.abxd .nm{flex:1;font-weight:700;font-size:16px;line-height:1.25}
.abxd .nd{display:flex;flex-direction:column;gap:3px;align-items:flex-end}
.abxd .chev{font-size:22px;color:var(--muted);transition:transform .15s}
.abxd[open] .chev{transform:rotate(90deg)}
.abxd[open]>summary{border-bottom:1px solid var(--line)}
.abxd .bd{padding:2px 12px 12px}
.need{flex-shrink:0;font-size:12px;font-weight:700;border-radius:6px;padding:3px 7px;white-space:nowrap}
.need-nein{background:var(--line);color:var(--ink)}.need-ja{background:#56642f;color:#fff}.need-breit{background:#9b3b2e;color:#fff}.need-kann{background:#a8842a;color:#1b1f12}
.abxs{padding:12px 0;border-bottom:1px dashed var(--line)}
.abxs:last-of-type{border-bottom:0}
.abxs .top{display:flex;gap:8px;align-items:flex-start;justify-content:space-between}
.abxs .sit{font-weight:700;font-size:15.5px;line-height:1.3}
.abxs .what{margin-top:4px;font-size:14px;line-height:1.4;color:var(--muted)}
.rxl{margin-top:10px;font-size:11.5px;font-weight:800;letter-spacing:.5px;text-transform:uppercase}
.rxl.l1{color:#56642f}.rxl.l2{color:#a8842a}.rxl.l3{color:#2f5f73}
@media (prefers-color-scheme:dark){.rxl.l1{color:#9fb46a}.rxl.l3{color:#7fb3c9}}
.rxo{margin-top:5px;border:1px solid var(--line);border-radius:10px;overflow:hidden}
.rx{display:grid;grid-template-columns:1fr auto;gap:2px 10px;padding:8px 10px;align-items:center}
.rx .sb{font-weight:700;font-size:15px;line-height:1.25;background:none;border:0;padding:0;color:var(--ink);text-align:left;font-family:inherit;cursor:pointer;text-decoration:underline;text-decoration-color:var(--line);text-underline-offset:3px}
.rx .ds{grid-column:1/2;font-size:14.5px;line-height:1.3}
.rx .ds b{font-weight:700}
.rx .rt{grid-row:1/3;grid-column:2;align-self:center;font-size:12px;font-weight:800;border-radius:6px;padding:4px 7px;color:#fff;white-space:nowrap}
.rt-iv{background:#2f5f73}.rt-po{background:#56642f}.rt-ivpo{background:linear-gradient(90deg,#2f5f73 50%,#56642f 50%)}
.rx .nt{grid-column:1/3;font-size:12.5px;color:var(--muted);line-height:1.35}
.rxor{text-align:center;font-size:12px;font-weight:700;color:var(--muted);margin:5px 0}
.rxplus{font-size:13px;font-weight:800;color:var(--muted);padding:0 10px;line-height:1;border-top:1px solid var(--line);border-bottom:1px solid var(--line);background:var(--bg)}
.abxmeta{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;align-items:center}
.dau{font-size:13px;font-weight:600;border:1px solid var(--accent);color:var(--ink);border-radius:6px;padding:2px 7px}
.abxq{font-size:12px;color:var(--muted)}
.abxln{display:inline-block;margin-top:8px;font-size:14px;font-weight:600;color:var(--brand2)}
@media (prefers-color-scheme:dark){.abxln{color:#b9c98a}}
.subd .bd p{margin:6px 0;font-size:14.5px}
.subd .bd .kv{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;font-size:14.5px;padding-top:8px}
.subd .bd .kv b{color:var(--muted);font-weight:600}
.allg{display:grid;gap:6px;margin:6px 0 2px}
.allg div{font-size:14px;line-height:1.4;padding-left:10px;border-left:3px solid var(--accent)}
`; document.head.appendChild(st);
  document.addEventListener("click",ev=>{
    const b=ev.target.closest(".abxf button"); if(!b) return;
    const g=b.dataset.g; b.parentNode.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));
    document.querySelectorAll("[data-abxg]").forEach(el=>{ el.style.display = (g==="alle"||el.dataset.abxg===g) ? "" : "none"; });
  });
  document.addEventListener("click",ev=>{
    const b=ev.target.closest(".rx .sb"); if(!b) return;
    const d=document.getElementById("sub-"+b.dataset.s); if(!d) return;
    const grp=d.closest("[data-abxg]"); if(grp) grp.style.display="";
    d.open=true; d.scrollIntoView({behavior:"smooth",block:"center"});
  });
})();

/* ---------- Substanzen: Erwachsene, normale Nieren- und Leberfunktion ---------- */
const SUB = {
  ampsulb:{n:"Ampicillin/Sulbactam",st:"3 g (2 g + 1 g) 3× tgl. i.v.",hi:"3 g 4× tgl. i.v.",ni:"ja",hw:"Hohe E.-coli-Resistenzraten möglich: lokale Resistenzlage beachten."},
  amoxclav:{n:"Amoxicillin/Clavulansäure",st:"p.o.: 500/125 mg 3× tgl.; i.v.: 1,2 g (1 g + 0,2 g) 3× tgl.",hi:"p.o.: 875/125 mg 3× tgl.; i.v.: 2,2 g 3× tgl.",ni:"ja",hw:"Gute Oralisierungsoption bei Mischinfektion."},
  piptaz:{n:"Piperacillin/Tazobactam",st:"4,5 g (4 g + 0,5 g) 4× tgl. i.v. über 30 min oder 3× tgl. über 4 h",hi:"4,5 g 4× tgl. i.v. über 3 h",ni:"ja",hw:"EUCAST: 4,5 g 3× tgl. (30 min) reicht bei manchen Infektionen wie intraabdominellen Infektionen. Verlängerte Infusion bei schwer Kranken."},
  cefuroxim:{n:"Cefuroxim",st:"i.v.: 0,75 g 3× tgl.",hi:"i.v.: 1,5 g 3× tgl.; p.o.: 500 mg 2× tgl.",ni:"ja",hw:"Bei intraabdomineller Infektion die höhere Dosis 1,5 g 3× tgl., immer mit Metronidazol. Orale Form schlecht bioverfügbar."},
  ceftriaxon:{n:"Ceftriaxon",st:"2 g 1× tgl. i.v.",hi:"2 g 2× tgl. oder 4 g 1× tgl. i.v.",ni:"nein",hw:"Erfasst keine Anaerobier: mit Metronidazol kombinieren. Keine Enterokokkenwirkung."},
  ctz:{n:"Ceftolozan/Tazobactam",st:"1,5 g (1 g + 0,5 g) 3× tgl. i.v. über 1 h",hi:"–",ni:"ja",hw:"Reserve bei ESBL/Pseudomonas; immer mit Metronidazol. Rücksprache Infektiologie/ABS."},
  cza:{n:"Ceftazidim/Avibactam",st:"2,5 g (2 g + 0,5 g) 3× tgl. i.v. über 2 h",hi:"–",ni:"ja",hw:"Reserve bei ESBL/Carbapenemase; immer mit Metronidazol. Rücksprache Infektiologie/ABS."},
  ertapenem:{n:"Ertapenem",st:"1 g 1× tgl. i.v. über 30 min",hi:"–",ni:"ja",hw:"Nicht Pseudomonas- und nicht Enterokokken-wirksam; geeignet bei ESBL-Risiko ambulant erworben."},
  meropenem:{n:"Meropenem",st:"1 g 3× tgl. i.v. über 30 min",hi:"2 g 3× tgl. i.v. über 3 h",ni:"ja",hw:"Pseudomonas-wirksam; Reserve für nosokomiale Infektionen und Schock."},
  imipenem:{n:"Imipenem/Cilastatin",st:"500 mg 4× tgl. i.v. über 30 min",hi:"1 g 4× tgl. i.v.",ni:"ja",hw:"Senkt die Krampfschwelle, besonders bei Niereninsuffizienz."},
  cipro:{n:"Ciprofloxacin",st:"i.v.: 400 mg 2× tgl.; p.o.: 500 mg 2× tgl.",hi:"i.v.: 400 mg 3× tgl.; p.o.: 750 mg 2× tgl.",ni:"ja",hw:"Ohne Anaerobierwirkung: mit Metronidazol. Fluorchinolone nur, wenn andere Mittel ungeeignet sind (Sehnen, Aorta, QT; Rote-Hand-Brief)."},
  levo:{n:"Levofloxacin",st:"500 mg 1× tgl. i.v./p.o.",hi:"500 mg 2× tgl.",ni:"ja",hw:"Fluorchinolon-Warnhinweise wie Ciprofloxacin."},
  moxi:{n:"Moxifloxacin",st:"400 mg 1× tgl. i.v./p.o.",hi:"–",ni:"nein",hw:"Erfasst Anaerobier, daher allein möglich. QT-Verlängerung; Fluorchinolon-Warnhinweise."},
  metro:{n:"Metronidazol",st:"i.v.: 500 mg 3× tgl. (Fachinformation); p.o.: 400 mg 3× tgl.",hi:"je nach Indikation",ni:"nein",hw:"Bei schwerer Leberinsuffizienz reduzieren. Kein Alkohol. Oral nahezu vollständig bioverfügbar."},
  tige:{n:"Tigecyclin",st:"100 mg Startdosis, dann 50 mg 2× tgl. i.v.",hi:"–",ni:"nein",hw:"Nicht Pseudomonas-wirksam; Reserve, z. B. bei schwerer Betalaktam-Allergie. Übelkeit häufig."},
  linezolid:{n:"Linezolid",st:"600 mg 2× tgl. i.v./p.o.",hi:"–",ni:"nein",hw:"Gegen MRSA und VRE. Blutbild kontrollieren (Thrombopenie bei längerer Gabe), Serotonin-Syndrom."},
  vanco:{n:"Vancomycin",st:"1 g 2× tgl. i.v. (oder 500 mg 4× tgl.)",hi:"–",ni:"ja",hw:"Spiegelkontrolle (TDM) erforderlich."},
  caspo:{n:"Caspofungin",st:"70 mg an Tag 1, dann 50 mg 1× tgl. i.v.",hi:"über 80 kg: 70 mg 1× tgl.",ni:"nein",hw:"Bei mittelschwerer Leberinsuffizienz Erhaltung 35 mg."},
  anidula:{n:"Anidulafungin",st:"200 mg an Tag 1, dann 100 mg 1× tgl. i.v.",hi:"–",ni:"nein",hw:"Keine Anpassung an Nieren- oder Leberfunktion nötig."},
  mica:{n:"Micafungin",st:"100 mg 1× tgl. i.v. (keine Startdosis)",hi:"–",ni:"nein",hw:""},
  fluco:{n:"Fluconazol",st:"800 mg an Tag 1, dann 400 mg 1× tgl. i.v./p.o.",hi:"–",ni:"ja",hw:"Nur bei stabilem Patienten und Azol-empfindlichem Stamm (nicht C. krusei; C. glabrata oft vermindert empfindlich)."},
  pylera:{n:"Pylera (Bismut, Metronidazol, Tetracyclin)",st:"3 Kapseln 4× tgl. p.o. (nach den Mahlzeiten und vor dem Schlafen), 10 Tage",hi:"–",ni:"–",hw:"Immer zusammen mit Omeprazol 20 mg 2× tgl. p.o. (Fachinformation). Kein Alkohol."},
  omep:{n:"Omeprazol",st:"20 mg 2× tgl. p.o. (zur Eradikation)",hi:"–",ni:"nein",hw:"Zusammen mit Pylera."}
};

// Verordnungszeile: [Substanz, Dosis, Intervall, Weg ("iv","po","ivpo"), Notiz]
const RT = {iv:"i.v.",po:"p.o.",ivpo:"i.v./p.o."};
const rx = ([s,d,f,r,nt]) => `<div class="rx"><button class="sb" data-s="${s}">${SUB[s].n}</button><span class="rt rt-${r}">${RT[r]}</span><span class="ds"><b>${d}</b> · ${f}</span>${nt?`<span class="nt">${nt}</span>`:""}</div>`;
const opt = o => `<div class="rxo">${o.map(rx).join(`<div class="rxplus">+</div>`)}</div>`;
const opts = (label,cls,list) => list && list.length ? `<div class="rxl ${cls}">${label}</div>${list.map(opt).join(`<div class="rxor">oder</div>`)}` : "";

const R = {
  ceftriMetro:[["ceftriaxon","2 g","1× tgl.","iv"],["metro","500 mg","3× tgl.","iv"]],
  cefuMetro:[["cefuroxim","1,5 g","3× tgl.","iv"],["metro","500 mg","3× tgl.","iv"]],
  ampsulb:[["ampsulb","3 g","3× tgl.","iv"]],
  piptaz3:[["piptaz","4,5 g","3× tgl.","iv","bei schwer Kranken 4× tgl. oder verlängerte Infusion"]],
  piptaz4:[["piptaz","4,5 g","4× tgl.","iv","verlängerte Infusion (3–4 h) möglich"]],
  erta:[["ertapenem","1 g","1× tgl.","iv"]],
  mero:[["meropenem","1 g","3× tgl.","iv","im septischen Schock 2 g 3× tgl. über 3 h"]],
  imi:[["imipenem","500 mg","4× tgl.","iv"]],
  ciproMetroIV:[["cipro","400 mg","2× tgl.","iv"],["metro","500 mg","3× tgl.","iv"]],
  moxi:[["moxi","400 mg","1× tgl.","ivpo"]],
  tige:[["tige","100 mg, dann 50 mg","2× tgl. (Start einmalig 100 mg)","iv","nicht Pseudomonas-wirksam"]],
  ctzMetro:[["ctz","1,5 g","3× tgl. über 1 h","iv"],["metro","500 mg","3× tgl.","iv"]],
  czaMetro:[["cza","2,5 g","3× tgl. über 2 h","iv"],["metro","500 mg","3× tgl.","iv"]],
  amoxclavPO:[["amoxclav","875/125 mg","3× tgl.","po"]],
  ciproMetroPO:[["cipro","500 mg","2× tgl.","po"],["metro","400 mg","3× tgl.","po"]],
  moxiPO:[["moxi","400 mg","1× tgl.","po"]]
};

// Erkrankungen: [Gruppe, Name, Kapitel-Link, Situationen]
const ABX_DIS = [
  ["Appendix","Akute Appendizitis",["k","appendizitis"],[
    {s:"Unkompliziert, Appendektomie",need:"ja",txt:"Einmalgabe 30–60 min vor dem Schnitt; nach der OP nicht fortführen.",
     first:[[["cefuroxim","1,5 g","einmalig","iv"],["metro","500 mg","einmalig","iv"]]],
     allergy:[[["cipro","400 mg","einmalig","iv"],["metro","500 mg","einmalig","iv"]]],
     dauer:"einmalig",q:"S1 Appendizitis, PAP"},
    {s:"Unkompliziert, konservativ (Studien-Schema)",need:"ja",txt:"Nur nach Aufklärung und ohne Appendikolith; Rückfallrisiko etwa ein Drittel. Schema der APPAC-Studie.",
     first:[R.erta],
     oral:[[["levo","500 mg","1× tgl.","po"],["metro","500 mg","3× tgl.","po"]]],
     dauer:"3 Tage i.v., dann 7 Tage p.o.",q:"Studie: APPAC (JAMA 2015)"},
    {s:"Perforation, Abszess, Peritonitis",need:"ja",txt:"Nach der OP fortsetzen; Abszess: Antibiotika plus Drainage.",
     first:[R.ceftriMetro,R.ampsulb,R.piptaz3],
     allergy:[R.ciproMetroIV,R.moxi],
     oral:[R.amoxclavPO,R.ciproMetroPO],
     dauer:"etwa 3–5 Tage nach Sanierung",q:"S1 Appendizitis, PEG"}]],
  ["Galle","Akute Cholezystitis",["k","cholezystolithiasis"],[
    {s:"Unkompliziert (Grad I/II), frühe Cholezystektomie",need:"kann",txt:"Kein sicherer Nutzen; wenn gegeben, nach der OP beenden.",
     first:[R.ceftriMetro,R.ampsulb],
     allergy:[R.ciproMetroIV],
     dauer:"bis 24 h nach OP",q:"S3 Galle, TG18"},
    {s:"Mit Sepsis, Abszess, Perforation (Grad III)",need:"breit",txt:"Sofort beginnen (A); Fokussanierung durch OP oder Drainage.",
     first:[R.piptaz4,R.ceftriMetro],
     allergy:[R.ciproMetroIV,R.moxi],
     oral:[R.amoxclavPO,R.ciproMetroPO],
     dauer:"4–7 Tage nach Sanierung",q:"S3 Galle, TG18"}]],
  ["Galle","Akute Cholangitis und ERC",["k","choledocholithiasis"],[
    {s:"Akute Cholangitis",need:"ja",txt:"Sofort beginnen; ERC mit Papillotomie innerhalb von 24 h, im Schock sofort drainieren. Metronidazol vor allem bei biliodigestiver Anastomose.",
     first:[R.ceftriMetro,R.piptaz3],
     allergy:[R.ciproMetroIV],
     oral:[R.amoxclavPO,R.ciproMetroPO],
     dauer:"4–7 Tage nach Drainage",q:"S3 Galle, TG18"},
    {s:"Elektive ERC",need:"nein",txt:"Keine Prophylaxe (A); Antibiotika nur bei unvollständiger Gangsanierung, dann wie Cholangitis.",dauer:"",q:"S3 Galle"}]],
  ["Kolon","Divertikulitis",["k","divertikulitis"],[
    {s:"CDD 1b ohne Risikofaktoren",need:"kann",txt:"Antibiotika können bei engmaschiger Kontrolle entfallen (0).",dauer:"",q:"S3 Divertikel"},
    {s:"CDD 1b mit Risikofaktoren",need:"ja",txt:"Immunsuppression, schwere Begleiterkrankung, deutliche Entzündung. Ambulant oral möglich, sonst stationär i.v.",
     first:[R.amoxclavPO,R.ciproMetroPO,R.ceftriMetro],
     allergy:[R.ciproMetroPO,R.moxiPO],
     dauer:"nach klinischem Verlauf",q:"S3 Divertikel"},
    {s:"CDD 2a/2b (Abszess)",need:"ja",txt:"Stationär i.v. (B); ab etwa 3 cm Drainage erwägen. Nach Besserung auf oral umstellen.",
     first:[R.ceftriMetro,R.ampsulb],
     allergy:[R.ciproMetroIV,R.moxi],
     oral:[R.amoxclavPO,R.ciproMetroPO],
     dauer:"nach Verlauf und Drainage",q:"S3 Divertikel"},
    {s:"CDD 2c (Perforation, Peritonitis)",need:"breit",txt:"Notfall-OP innerhalb von 6 h plus Antibiotika.",
     first:[R.piptaz4,R.erta],
     allergy:[R.moxi,R.tige],
     dauer:"nach PEG-Stufe (meist 3–5 Tage)",q:"S3 Divertikel, PEG"}]],
  ["Notfall","Sekundäre Peritonitis",["k","peritonitis"],[
    {s:"Ambulant erworben, lokal",need:"ja",txt:"Enterokokken nur bei bekannter Kolonisation gezielt abdecken.",
     first:[R.ceftriMetro,R.cefuMetro,R.ampsulb],
     allergy:[R.ciproMetroIV],
     oral:[R.amoxclavPO,R.ciproMetroPO],
     dauer:"1–3 Tage nach Sanierung",q:"PEG"},
    {s:"Ambulant erworben, schwer oder diffus",need:"breit",txt:"Diffuse Peritonitis, Sepsis oder Risikofaktoren.",
     first:[R.piptaz4,R.erta],
     allergy:[R.moxi,R.tige],
     oral:[R.amoxclavPO,R.moxiPO],
     dauer:"5 Tage nach Sanierung",q:"PEG"},
    {s:"Tertiär oder septischer Schock",need:"breit",txt:"Ohne Ansprechen nach 7–10 Tagen absetzen und neu Proben gewinnen. Bei MRSA- oder VRE-Risiko Linezolid dazu.",
     first:[R.mero,R.imi],
     allergy:[[["tige","100 mg, dann 50 mg","2× tgl.","iv","Pseudomonas nicht erfasst: Rücksprache Infektiologie"]]],
     dauer:"7–10 Tage",q:"PEG"}]],
  ["Notfall","Ulkusperforation",["notfall","perforation"],[
    {s:"Perforiertes Ulkus",need:"breit",txt:"Breit und früh, Kulturen auf Bakterien und Pilze. Antimykotikum nur bei hohem Risiko (siehe Pilze).",
     first:[R.piptaz3,R.ceftriMetro],
     allergy:[R.moxi,R.ciproMetroIV],
     dauer:"3–5 Tage",q:"WSES 2020"},
    {s:"Danach: H. pylori positiv",need:"ja",txt:"Eradikation oral nach Kostaufbau; Erfolgskontrolle frühestens 4 Wochen nach Antibiotika und 2 Wochen nach PPI.",
     first:[[["pylera","3 Kapseln","4× tgl.","po"],["omep","20 mg","2× tgl.","po"]]],
     dauer:"10 Tage",q:"S2k H. pylori (8.4), Fachinformation"}]],
  ["Notfall","Anastomoseninsuffizienz",["notfall","insuffizienz"],[
    {s:"Postoperative Peritonitis (nosokomial)",need:"breit",txt:"Relaparotomie oder Drainage; Kulturen abnehmen.",
     first:[R.mero,R.imi,R.erta],
     allergy:[R.tige],
     dauer:"7–10 Tage",q:"PEG"},
    {s:"ESBL-Nachweis oder hohes Risiko",need:"breit",txt:"Nach Rücksprache mit Infektiologie/ABS-Team.",
     first:[R.ctzMetro,R.czaMetro],
     dauer:"7–10 Tage",q:"PEG"}]],
  ["Notfall","Akute Mesenterialischämie",["notfall","mesenterialischaemie"],[
    {s:"Akute Mesenterialischämie",need:"ja",txt:"Antibiotika (Klasse I) plus Heparin; Revaskularisation vor Resektion. Auswahl wie bei schwerer ambulant erworbener Infektion.",
     first:[R.piptaz3],
     allergy:[R.moxi],
     dauer:"nach Verlauf",q:"ESVS, Auswahl analog PEG"}]],
  ["Notfall","Varizenblutung bei Leberzirrhose",["notfall","ogib"],[
    {s:"Ösophagus- oder Fundusvarizen",need:"ja",txt:"Antibiotika vor der Endoskopie, zusammen mit vasoaktiver Substanz.",
     first:[[["ceftriaxon","1 g","1× tgl.","iv","bei Varizenblutung niedrigere Dosis als bei Peritonitis"]]],
     allergy:[[["cipro","400 mg","2× tgl.","iv","lokale Resistenzlage beachten"]]],
     dauer:"höchstens 7 Tage",q:"ESGE 2022 (stark), S2k GI-Blutung"}]],
  ["Pankreas","Akute Pankreatitis",["k","pankreatitis-akut"],[
    {s:"Ohne Infektion (auch nekrotisierend)",need:"nein",txt:"Keine Prophylaxe.",dauer:"",q:"S3 Pankreatitis"},
    {s:"Infizierte Nekrose, Abszess, Cholangitis",need:"ja",txt:"Erst bei Verdacht auf Infektion; gut pankreasgängige Substanzen; Step-up mit Drainage.",
     first:[R.mero,R.piptaz3,R.imi],
     allergy:[R.moxi,R.tige],
     oral:[R.moxiPO,R.ciproMetroPO],
     dauer:"nach Verlauf und Intervention",q:"PEG, S3 Pankreatitis"}]],
  ["Prokto","Analabszess",["k","fistel"],[
    {s:"Nach ausreichender Drainage",need:"nein",txt:"Keine Routine-Antibiotika.",dauer:"",q:"S3 Analabszess"},
    {s:"Ausnahmen: Immunsuppression, Weichteilinfektion, systemische Zeichen",need:"ja",txt:"Die Leitlinie nennt keine Substanzen; Auswahl nach Hausstandard.",
     first:[R.ampsulb,R.amoxclavPO],
     allergy:[R.ciproMetroPO],
     dauer:"nach Verlauf",q:"S3 Analabszess, Auswahl analog"}]],
  ["Prokto","Hämorrhoiden-OP",["k","haemorrhoiden"],[
    {s:"Operation",need:"nein",txt:"Keine routinemäßige Prophylaxe (A), kein Routine-Metronidazol.",dauer:"",q:"S3 Hämorrhoiden"}]],
  ["Pilze","Intraabdominelle Candida-Infektion",null,[
    {s:"Instabil oder Azol-Vorbehandlung",need:"breit",txt:"Echinocandin; nach Stabilisierung und bei empfindlichem Stamm auf Fluconazol umstellen.",
     first:[[["caspo","70 mg, dann 50 mg","1× tgl.","iv"]],[["anidula","200 mg, dann 100 mg","1× tgl.","iv"]],[["mica","100 mg","1× tgl.","iv"]]],
     oral:[[["fluco","400 mg","1× tgl.","po","nur bei empfindlichem Stamm"]]],
     dauer:"mindestens 14 Tage",q:"PEG, S1 Candida"},
    {s:"Stabil, Azol-empfindlicher Stamm",need:"ja",txt:"Keine routinemäßige Fluconazol-Prophylaxe bei Peritonitis.",
     first:[[["fluco","800 mg, dann 400 mg","1× tgl.","ivpo"]]],
     dauer:"mindestens 14 Tage",q:"PEG, S1 Candida"}]]
];
const ABX_GROUPS = [["Appendix","Appendix"],["Galle","Galle"],["Kolon","Kolon"],["Notfall","Peritonitis & Notfälle"],["Pankreas","Pankreas"],["Prokto","Prokto"],["Pilze","Pilze"]];
const NEED = {nein:"keine AB",kann:"AB optional",ja:"Antibiotika",breit:"breit, sofort"};
const NEED_ORDER = ["nein","kann","ja","breit"];
const needRange = items => { const n=[...new Set(items.map(i=>i.need))].sort((a,b)=>NEED_ORDER.indexOf(a)-NEED_ORDER.indexOf(b));
  return [n[0], n[n.length-1]].filter((x,i,a)=>a.indexOf(x)===i).map(k=>`<span class="need need-${k}">${NEED[k]}</span>`).join(""); };

const abxSit = x => `<div class="abxs">
  <div class="top"><div class="sit">${x.s}</div><span class="need need-${x.need}">${NEED[x.need]}</span></div>
  <div class="what">${x.txt}</div>
  ${opts("Erste Wahl","l1",x.first)}${opts("Bei Penicillinallergie","l2",x.allergy)}${opts("Umstellung auf oral","l3",x.oral)}
  <div class="abxmeta">${x.dauer?`<span class="dau">Dauer: ${x.dauer}</span>`:""}<span class="abxq">${x.q}</span></div></div>`;
const abxDis = ([g,name,ln,items]) => `<details class="abxd">
  <summary><span class="nm">${name}</span><span class="nd">${needRange(items)}</span><span class="chev">›</span></summary>
  <div class="bd">${items.map(abxSit).join("")}${ln?`<a class="abxln" href="#/${ln[0]}/${ln[1]}">Zum Kapitel ›</a>`:""}</div></details>`;
const subCard = ([k,v]) => `<details class="abxd subd" id="sub-${k}"><summary><span class="nm">${v.n}</span><span class="chev">›</span></summary>
  <div class="bd"><div class="kv"><b>Standard</b><span>${v.st}</span><b>Hoch</b><span>${v.hi}</span><b>Niere</b><span>${v.ni==="ja"?"Anpassung nötig (dosing.de)":v.ni==="nein"?"keine Anpassung":"–"}</span></div>${v.hw?`<p>${v.hw}</p>`:""}</div></details>`;

fill("periop","abx-therapie",{
  syn:["Antibiotika","Antibiose","kalkulierte Therapie","Dosierung","Peritonitis","Cholangitis","Divertikulitis","Metronidazol","Piperacillin/Tazobactam","Ceftriaxon","Cefuroxim","Ampicillin/Sulbactam","Ertapenem","Meropenem","Ciprofloxacin","Moxifloxacin","Tigecyclin","ESBL","Candida","Caspofungin","Fluconazol","Penicillinallergie","Oralisierung"],
  labels:{inhalt:"Nach Erkrankung"},
  s:{
    kurz:`<ul>
      <li><b>Fokussanierung zuerst</b>, Antibiotika früh (bei Sepsis innerhalb 1 h), vorher Blutkulturen und Abstriche.</li>
      <li><b>Dosen</b> gelten für Erwachsene mit normaler Nieren- und Leberfunktion. Bei Niereninsuffizienz anpassen (dosing.de).</li>
      <li><b>Kurz behandeln</b> nach erfolgreicher Sanierung (PEG): lokal ohne Risiko <b>1 Tag</b> · lokale Peritonitis <b>3 Tage</b> · ausgedehnt/Risiko <b>5 Tage</b> · nosokomial/Schock <b>7–10 Tage</b>.</li>
      <li><b>Oralisieren</b>, wenn kreislaufstabil, fieberfrei, Darm funktioniert und Kost vertragen wird. <b>Deeskalieren</b>, sobald die Kultur da ist.</li>
    </ul>`,
    inhalt:`<div class="abxf"><button class="on" data-g="alle">Alle</button>${ABX_GROUPS.map(([g,n])=>`<button data-g="${g}">${n}</button>`).join("")}</div>
      <p class="abxhint">Erkrankung antippen zum Aufklappen. Substanzname antippen öffnet den Steckbrief.</p>`+
      ABX_GROUPS.map(([g,n])=>`<div data-abxg="${g}"><div class="abxg">${n}</div>${ABX_DIS.filter(r=>r[0]===g).map(abxDis).join("")}</div>`).join("")+
      `<div class="abxg">Penicillinallergie (DGAKI 2025)</div>
      <div class="allg">
        <div><b>Erst klären:</b> Über 90 % der angegebenen Allergien bestätigen sich im Test nicht.</div>
        <div><b>Geringes Risiko</b> (leichter Ausschlag in der Kindheit oder über 5 Jahre her, keine Anaphylaxie): Betalaktam in voller Dosis unter Aufsicht.</div>
        <div><b>Verzögerter Ausschlag:</b> Betalaktam mit anderer Seitenkette, z. B. Cefazolin oder Cephalosporin der 2. bis 5. Generation.</div>
        <div><b>Urtikaria (Soforttyp):</b> Nicht-Betalaktam oder Cephalosporin mit anderer Seitenkette; zuerst ein Zehntel der Dosis, Notfallbereitschaft.</div>
        <div><b>Anaphylaxie, DRESS, SJS/TEN:</b> keine Betalaktame; Carbapenem nur bei vitaler Indikation nach allergologischer Einschätzung.</div>
        <div>Kreuzreaktion Penicillin zu Cephalosporin etwa 2 %, zu Carbapenem unter 1 %.</div>
      </div>`+
      `<div class="abxg">Substanzen (Steckbriefe)</div><div data-abxg="Substanzen">${Object.entries(SUB).map(subCard).join("")}</div>`+
      H.studie("STOP-IT (Sawyer RG et al., N Engl J Med 2015): Nach adäquater Fokussanierung waren etwa 4 Tage Antibiotika einer längeren Gabe nicht unterlegen.")+
      H.unsicher("Die Dosierungen folgen EUCAST v16.0 und der Dosistabelle des Uniklinikums Würzburg, Metronidazol i. v. und Pylera der Fachinformation. EUCAST weist selbst darauf hin, dass seine Tabelle keine Dosierungsanleitung für die klinische Praxis ist. Die Substanzauswahl folgt der PEG-Leitlinie für intraabdominelle Infektionen (2018, abgelaufen). Für Galle, Divertikulitis, Analabszess und Mesenterialischämie nennt keine deutsche Leitlinie konkrete Präparate; die Auswahl ist dort analog zur PEG übertragen. Die Angaben zur Nierenanpassung sind nur eine Orientierung. Maßgeblich bleiben lokale Resistenzlage, Hausstandard (ABS-Team) und Fachinformation."),
    stimmt:H.stimmt("Antibiotika bis das CRP normal ist","stimmt nicht","Nach erfolgreicher Fokussanierung reicht meist eine kurze Therapie (PEG-Stufen 1–3: 1–5 Tage).")+
      H.stimmt("Ceftriaxon allein reicht bei Peritonitis","stimmt nicht","Ceftriaxon und Cefuroxim erfassen keine Anaerobier: immer mit Metronidazol kombinieren.")+
      H.stimmt("Penicillinallergie heißt: nie wieder Betalaktame","stimmt nicht","Über 90 % bestätigen sich nicht; je nach Reaktion sind Cephalosporine mit anderer Seitenkette oder Carbapeneme möglich.")+
      H.stimmt("Jede Pankreatitis braucht Antibiotika","stimmt nicht","Keine Prophylaxe; erst bei Verdacht auf Infektion.")+
      H.stimmt("Bei Peritonitis immer Fluconazol dazu","stimmt nicht","Keine routinemäßige antimykotische Prophylaxe."),
    pruefung:`<ul><li>Verordnen Sie die kalkulierte Therapie bei lokaler ambulant erworbener Peritonitis mit Dosis und Intervall – und wie lange?</li><li>Was geben Sie bei Anastomoseninsuffizienz mit Peritonitis, was bei ESBL-Risiko?</li><li>Wie gehen Sie mit einer angegebenen Penicillinallergie um?</li><li>Wann und womit stellen Sie auf oral um?</li></ul>`
  },
  sources:[src("peg"), src("eucast"), src("wuerzburg"), src("dosing"), src("dgaki"), src("fiMetro"), src("fiPylera"), src("candida"), src("esgeVarizen"), src("tg18"), src("appendizitis"), src("galle"), src("divertikel"), src("pankreatitis"), src("abszess"), src("haemorrhoiden"), src("wsesUlkus"), src("esvs"), src("ulkus"),
    {t:"Studie: Sawyer RG et al. Trial of Short-Course Antimicrobial Therapy for Intraabdominal Infection (STOP-IT). N Engl J Med 2015;372:1996–2005",u:"https://pubmed.ncbi.nlm.nih.gov/25992746/"},
    {t:"Studie: Salminen P et al. Antibiotic Therapy vs Appendectomy for Uncomplicated Acute Appendicitis (APPAC). JAMA 2015;313:2340–2348",u:"https://pubmed.ncbi.nlm.nih.gov/26080338/"}],
  links:[["periop","abx"],["k","peritonitis"],["notfall","insuffizienz"],["k","choledocholithiasis"],["k","divertikulitis"],["k","pankreatitis-akut"]],
  cards:[
    {q:"Lokale ambulant erworbene Peritonitis – Verordnung?",a:"Ceftriaxon 2 g 1× tgl. i.v. + Metronidazol 500 mg 3× tgl. i.v. (oder Ampicillin/Sulbactam 3 g 3× tgl. i.v.); 1–3 Tage nach Sanierung."},
    {q:"Schwere/diffuse Peritonitis – Verordnung?",a:"Piperacillin/Tazobactam 4,5 g 4× tgl. i.v. oder Ertapenem 1 g 1× tgl. i.v.; etwa 5 Tage."},
    {q:"Anastomoseninsuffizienz mit Peritonitis – Verordnung?",a:"Meropenem 1 g 3× tgl. i.v. (Schock: 2 g 3× über 3 h); ESBL: Ceftolozan/Tazobactam 1,5 g 3× + Metronidazol; 7–10 Tage."},
    {q:"Penicillinallergie bei Peritonitis – Alternative?",a:"Ciprofloxacin 400 mg 2× tgl. i.v. + Metronidazol 500 mg 3× tgl. i.v.; schwer: Moxifloxacin 400 mg 1× tgl. oder Tigecyclin 100 mg, dann 50 mg 2× tgl."},
    {q:"Oralisierung nach intraabdomineller Infektion?",a:"Amoxicillin/Clavulansäure 875/125 mg 3× tgl. p.o. oder Ciprofloxacin 500 mg 2× + Metronidazol 400 mg 3× tgl. p.o."},
    {q:"Varizenblutung – Antibiotikum?",a:"Ceftriaxon 1 g 1× tgl. i.v., höchstens 7 Tage (ESGE)."},
    {q:"Candida intraabdominell, instabil – Verordnung?",a:"Caspofungin 70 mg Tag 1, dann 50 mg 1× tgl. i.v. (oder Anidulafungin 200/100 mg); mindestens 14 Tage."},
    {q:"H.-pylori-Eradikation nach Ulkusperforation?",a:"Pylera 3 Kapseln 4× tgl. + Omeprazol 20 mg 2× tgl. p.o. für 10 Tage."}
  ],
  quiz:[
    {q:"Patient nach Sigmaresektion, Tag 5: Anastomoseninsuffizienz mit Peritonitis, Relaparotomie. Welche kalkulierte Antibiose passt?",o:["Cefuroxim 1,5 g 3× tgl. + Metronidazol","Meropenem 1 g 3× tgl. i.v.","Amoxicillin/Clavulansäure 875/125 mg p.o.","Keine, nur Spülung"],c:1,e:"Nosokomiale postoperative Peritonitis: Carbapenem; bei ESBL-Risiko Ceftolozan/Tazobactam oder Ceftazidim/Avibactam plus Metronidazol."},
    {q:"Welche Verordnung ist bei lokaler ambulant erworbener Peritonitis unvollständig?",o:["Ceftriaxon 2 g 1× tgl. allein","Ceftriaxon 2 g 1× + Metronidazol 500 mg 3× tgl.","Ampicillin/Sulbactam 3 g 3× tgl.","Ciprofloxacin 400 mg 2× + Metronidazol 500 mg 3× tgl."],c:0,e:"Ceftriaxon erfasst keine Anaerobier und braucht Metronidazol."},
    {q:"Welche Metronidazol-Dosis i. v. nennt die Fachinformation für anaerobe Infektionen?",o:["250 mg 2× tgl.","500 mg alle 8 Stunden","1 g alle 6 Stunden","2 g einmalig"],c:1,e:"500 mg alle 8 Stunden, alternativ 1,5 g am ersten Tag und danach 1 g täglich."},
    {q:"Welches Antibiotikum gibt man bei Varizenblutung und Leberzirrhose?",o:["Meropenem 1 g 3× tgl.","Ceftriaxon 1 g 1× tgl. i.v., höchstens 7 Tage","Vancomycin 1 g 2× tgl.","Keines"],c:1,e:"ESGE: Ceftriaxon 1 g/Tag bis zu 7 Tage (starke Empfehlung)."},
    {q:"Patientin mit Ausschlag auf Amoxicillin vor 20 Jahren. Was ist laut DGAKI möglich?",o:["Nie wieder Betalaktame","Betalaktam mit anderer Seitenkette, z. B. Cephalosporin, unter Aufsicht","Nur Vancomycin","Nur Tigecyclin"],c:1,e:"Bei verzögertem Ausschlag: Betalaktam mit anderer Seitenkette unter Aufsicht."}
  ]
});

[["k","appendizitis"],["k","cholezystolithiasis"],["k","choledocholithiasis"],["k","divertikulitis"],["k","peritonitis"],["k","pankreatitis-akut"],["k","fistel"],
 ["notfall","perforation"],["notfall","insuffizienz"],["notfall","akutes-abdomen"],["notfall","mesenterialischaemie"],["notfall","ogib"],["op","appendektomie"],["periop","abx"]]
.forEach(([t,id])=>{
  const e=({k:KRANKHEITEN,notfall:NOTFAELLE,op:OPS,periop:PERIOP})[t].find(x=>x.id===id);
  if(!e) throw new Error("ABX-Link: "+t+"/"+id);
  if(!e.links.some(([a,b])=>a==="periop"&&b==="abx-therapie")) e.links.push(["periop","abx-therapie"]);
});
