// Zentrale Liste der verwendeten Leitlinien. Kapitel verweisen per LL.xxx darauf.
const LL = {
  appendizitis: {t:"S1-Leitlinie Empfehlungen zur Therapie der akuten Appendizitis bei Erwachsenen (DGAV), AWMF 088-011, Stand 12/2021",
    u:"https://register.awmf.org/de/leitlinien/detail/088-011", kurz:"S1 Appendizitis 2021", gebiet:"Kolon"},
  lamn: {t:"S2k-Leitlinie Diagnostik, Therapie und Nachsorge von low-grade muzinösen Neoplasien der Appendix (LAMN), AWMF 088-012, 2024",
    u:"https://register.awmf.org/de/leitlinien/detail/088-012", kurz:"S2k LAMN 2024", gebiet:"Kolon"},
  divertikel: {t:"S3-Leitlinie Divertikelkrankheit/Divertikulitis (DGVS, DGAV), AWMF 021-020, Version 2.0, 11/2021",
    u:"https://register.awmf.org/de/leitlinien/detail/021-020", kurz:"S3 Divertikelkrankheit 2021", gebiet:"Kolon"},
  galle: {t:"S3-Leitlinie Prävention, Diagnostik und Behandlung von Gallensteinen (DGVS, DGAV), AWMF 021-008, Stand 2018",
    u:"https://register.awmf.org/de/leitlinien/detail/021-008", kurz:"S3 Gallensteine 2018", gebiet:"Galle",
    hinweis:"Laut AWMF länger als 5 Jahre nicht aktualisiert, die Überarbeitung läuft. Empfehlungen gelten bis zur Neufassung als Orientierung."},
  herniasurge: {t:"HerniaSurge Group: International guidelines for groin hernia management. Hernia 2018;22:1–165",
    u:"https://doi.org/10.1007/s10029-017-1668-x", kurz:"HerniaSurge 2018 (international)", gebiet:"Hernie"},
  herniasurge23: {t:"Stabilini C et al.: Update of the international HerniaSurge guidelines for groin hernia management. BJS Open 2023;7:zrad080",
    u:"https://doi.org/10.1093/bjsopen/zrad080", kurz:"HerniaSurge-Update 2023 (international)", gebiet:"Hernie"},
  ehsNarbe: {t:"European Hernia Society: Midline incisional hernia guidelines. Br J Surg 2023;110:1732–1768",
    u:"https://doi.org/10.1093/bjs/znad284", kurz:"EHS Narbenhernie 2023 (international)", gebiet:"Hernie"},
  ehsNotfall: {t:"Stabilini C et al.: EHS Guidelines on the Management of Primary Ventral and Incisional Hernias Under Emergency Conditions. J Abdom Wall Surg 2026;5:16228",
    u:"https://doi.org/10.3389/jaws.2026.16228", kurz:"EHS Notfall-Bauchwandhernie 2026 (international)", gebiet:"Hernie"},
  wsesIleus: {t:"ten Broek RPG et al.: Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update of the evidence-based guidelines from the World Society of Emergency Surgery. World J Emerg Surg 2018;13:24",
    u:"https://doi.org/10.1186/s13017-018-0185-2", kurz:"WSES Adhäsionsileus 2017 (international)", gebiet:"Notfall",
    hinweis:"Eine deutsche AWMF-Leitlinie zum Ileus gibt es nicht. Diese internationale Leitlinie ist hier die Grundlage."},
  krk: {t:"S3-Leitlinie Kolorektales Karzinom, Leitlinienprogramm Onkologie (Deutsche Krebsgesellschaft, Deutsche Krebshilfe, AWMF), AWMF 021-007OL, Version 3.0, 2025",
    u:"https://www.leitlinienprogramm-onkologie.de/leitlinien/kolorektales-karzinom", kurz:"S3 Kolorektales Karzinom 3.0 (2025)", gebiet:"Onkologie"},
  krkDAE: {t:"Zusammenfassung der S3-Leitlinie Kolorektales Karzinom Version 3.0. Dtsch Arztebl Int 2025;122:729–734",
    u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC12947252/", kurz:"Ärzteblatt-Zusammenfassung KRK 2025", gebiet:"Onkologie"},
  herniasurgeDE: {t:"Weyhe D et al.: HerniaSurge – Kommentar der CAH/DGAV und der Deutschen Herniengesellschaft. Chirurg 2018;89:631–638",
    u:"https://doi.org/10.1007/s00104-018-0673-7", kurz:"DGAV/DHG-Kommentar zu HerniaSurge", gebiet:"Hernie"}
};
// Quelle aus der Liste holen
const src = k => ({t:LL[k].t, u:LL[k].u});
