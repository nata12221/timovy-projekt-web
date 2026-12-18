/*
 * DOKUMENTÁCIA
 * ------------
 * Ako pridať dokument:
 *   1. Nahraj súbor do priečinka documents/documentation/
 *   2. Pridaj nový objekt do poľa DOCUMENTS.
 *   3. "category" musí byť jedna z hodnôt v DOCUMENT_CATEGORIES (presne rovnaký text).
 *   4. Jeden dokument môže mať viac formátov v poli "files" (napr. PDF a PPTX).
 */
window.DOCUMENT_CATEGORIES = [
  "Analýza",
  "Návrh riešenia",
  "Architektúra",
  "Dáta",
  "Machine Learning",
  "Testovanie",
  "Technická dokumentácia",
  "Používateľská dokumentácia",
  "Ostatné"
];

window.DOCUMENTS = [
  {
    id: "ai-parky-sprava-od-pr20",
    title: "AI PARKY – správa o zmenách od PR #20",
    category: "Technická dokumentácia",
    version: "1.0",
    author: "Natália Žilová, Nemanja Polić, Filip Štrba, Nikita Ziborov, Martin Ljavo",
    added: "18. 12. 2026",
    updated: "18. 12. 2026",
    description: "Prehľad zmien od 3. do 18. decembra 2026 (PR #20 – #30). Prezentácia opisuje denný zber z Košíka, ceny zo šiestich ďalších reťazcov, úpravy klasifikácie a známe problémy.",
    files: [
      "documents/documentation/technical/ai-parky-sprava-od-pr20.pdf",
      "documents/documentation/technical/ai-parky-sprava-od-pr20.pptx"
    ]
  },
  {
    id: "ai-parky-stav-a-nasadenie",
    title: "AI PARKY – stav projektu a pripravenosť na nasadenie",
    category: "Technická dokumentácia",
    version: "1.0",
    author: "Natália Žilová, Nikita Ziborov, Martin Ljavo, Nemanja Polić, Filip Štrba",
    added: "5. 12. 2026",
    updated: "5. 12. 2026",
    description: "Aktuálny stav zberu a spracovania cien, odolnosť systému, pripravenosť na školský server a ďalšia roadmapa projektu.",
    files: [
      "documents/documentation/technical/ai-parky-stav-projektu-a-pripravenost-na-nasadenie.pdf",
      "documents/documentation/technical/ai-parky-stav-projektu-a-pripravenost-na-nasadenie.pptx"
    ]
  },
  {
    id: "tok-systemu-detailny",
    title: "Detailný tok systému – hlavné úlohy 1 až 3",
    category: "Architektúra",
    version: "1.0",
    author: "Tím AI PARKY",
    added: "5. 12. 2026",
    updated: "5. 12. 2026",
    description: "Podrobný diagram automatizovaného zberu, integrácie dát a analýzy historického vývoja cien vrátane rozhodovacích krokov.",
    preview: "documents/documentation/architecture/flowchart-detailny.png",
    files: ["documents/documentation/architecture/flowchart-detailny.png"]
  },
  {
    id: "tok-systemu-zjednoduseny",
    title: "Zjednodušený tok systému – prvý semester",
    category: "Architektúra",
    version: "1.0",
    author: "Tím AI PARKY",
    added: "5. 12. 2026",
    updated: "5. 12. 2026",
    description: "Prehľad troch hlavných častí riešenia: zber dát, spracovanie a databáza, následná analýza cien.",
    preview: "documents/documentation/architecture/flowchart-zjednoduseny.png",
    files: ["documents/documentation/architecture/flowchart-zjednoduseny.png"]
  },
  {
    id: "textovy-opis-toku",
    title: "Textový opis toku systému",
    category: "Architektúra",
    version: "1.0",
    author: "Tím AI PARKY",
    added: "5. 12. 2026",
    updated: "5. 12. 2026",
    description: "Textový sprievodca zberom trhových dát, ich spracovaním a analýzou historického vývoja cien.",
    files: ["documents/documentation/architecture/textovy-opis-toku-systemu.pdf"]
  },
  {
    id: "stav-databazy",
    title: "Stav databázy PostgreSQL",
    category: "Dáta",
    version: "1.0",
    author: "Bc. Martin Ljavo",
    added: "5. 12. 2026",
    updated: "5. 12. 2026",
    description: "Databázový tok od JSONL po PostgreSQL, návrh siedmich tabuliek, pravidlá importu a porovnanie s MongoDB.",
    files: ["documents/documentation/data/stav-databazy-final.pptx"]
  },
  {
    id: "aktualizacia-2026-11-12",
    title: "Ukladanie dát z LLM scrapera – aktualizácia 12. 11. 2026",
    category: "Návrh riešenia",
    version: "1.0",
    author: "Tím AI PARKY",
    added: "5. 12. 2026",
    updated: "12. 11. 2026",
    description: "Porovnanie relačného a dokumentového modelu, scraper model v2, formát JSONL a vtedajšia roadmapa riešenia.",
    files: ["documents/documentation/solution-design/timovy-projekt-update-2026-11-12.pptx"]
  }
];
