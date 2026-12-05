/*
 * STAV PROJEKTU – týždenné záznamy
 * ---------------------------------
 * Ako pridať nový týždeň:
 *   1. Skopíruj celý objekt { ... } jedného týždňa.
 *   2. Vlož ho kamkoľvek do poľa (poradie nie je dôležité – web zoradí podľa "week").
 *   3. Uprav hodnoty. "deadline" je nepovinný.
 *   4. Nezabudni na čiarku medzi objektmi.
 * Najnovší týždeň (najvyššie číslo) sa automaticky zobrazí aj na domovskej stránke.
 */
window.PROJECT_STATUS = [
  {
    week: 49,
    date: "december 2026",
    description: "Zber a import do PostgreSQL sú pripravené na pravidelnú prevádzku. Nasleduje nasadenie na školský server, dlhodobejší zber a prvé analytické prehľady.",
    completed: [
      { title: "REST služba a Docker Compose", owner: "Tím AI PARKY" },
      { title: "Víkendový rozvrh zberu pre 46 podkategórií", owner: "Tím AI PARKY" },
      { title: "Crawler a scraper cien, balení a akcií", owner: "Tím AI PARKY" },
      { title: "Klasifikácia modelom Qwen a príznak ručnej kontroly", owner: "Tím AI PARKY" },
      { title: "Import JSONL do PostgreSQL bez duplikátov", owner: "Tím AI PARKY" },
      { title: "História cien a jednotkové ceny", owner: "Tím AI PARKY" },
      { title: "Automatické opakovanie a obnova po chybách", owner: "Tím AI PARKY" }
    ],
    inProgress: [
      { title: "Nasadenie na školský server po získaní SSH prístupu", owner: "Tím AI PARKY" },
      { title: "Zber dlhšej histórie cien", owner: "Tím AI PARKY" }
    ],
    planned: [
      { title: "Párovanie produktov medzi predajcami", owner: "Tím AI PARKY" },
      { title: "Pridanie ďalšieho zdroja cien", owner: "Tím AI PARKY" },
      { title: "Prvé grafy, tabuľky a analýza zmien cien", owner: "Tím AI PARKY" }
    ]
  },
  {
    week: 46,
    date: "12. 11. 2026",
    description: "Dokončený scraper model v2, nový dátový model a crawler kategórií. Tím pripravoval databázu a automatizovaný víkendový tok.",
    completed: [
      { title: "Scraper kosik.sk a dátový model 0.2", owner: "Tím AI PARKY" },
      { title: "Crawler kategórií s manifestom", owner: "Tím AI PARKY" },
      { title: "Klasifikácia Qwen s breadcrumbom", owner: "Tím AI PARKY" },
      { title: "Priebežný zápis do denného JSONL", owner: "Tím AI PARKY" },
      { title: "152 offline testov", owner: "Tím AI PARKY" }
    ],
    inProgress: [
      { title: "Výber databázy a návrh schémy", owner: "Tím AI PARKY" },
      { title: "Rozvrh podkategórií a spracovanie váženého tovaru", owner: "Tím AI PARKY" }
    ],
    planned: [
      { title: "Pravidelný víkendový zber", owner: "Tím AI PARKY" },
      { title: "Import JSONL do databázy", owner: "Tím AI PARKY" },
      { title: "Analýza trendov a sezónnosti cien", owner: "Tím AI PARKY" }
    ]
  }
];
