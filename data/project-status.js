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
    week: 14,
    date: "18. 12. 2026",
    description: "Ceny z Košíka už zbierame denne. Cez CenySlovensko sme získali údaje zo šiestich ďalších reťazcov. Najbližšie importujeme ceny za približne jeden rok a na grafoch porovnáme ich vývoj pri vybraných produktoch.",
    completed: [
      { title: "Denný zber zo všetkých 46 kategórií Košíka o 23:00", owner: "Tím AI PARKY" },
      { title: "Prvý úplný zber 14. 12. zachytil 4 321 rôznych produktov Košíka", owner: "Tím AI PARKY" },
      { title: "Zber cien cez cenyslovensko.sk s denným plánom o 6:00 (Kaufland, Billa, Tesco, Fresh Plus, Terno a Lidl)", owner: "Tím AI PARKY" },
      { title: "Jednotné triedenie produktov modelom Qwen do 13 kategórií a 76 podkategórií", owner: "Tím AI PARKY" },
      { title: "Oprava 7 z 12 známych problémov vrátane duplicít, stránok 404 a chybných cien vypredaných produktov", owner: "Tím AI PARKY" },
      { title: "Prvé porovnanie sortimentu a cien Košíka s údajmi z CenySlovensko", owner: "Filip Štrba" }
    ],
    inProgress: [
      { title: "Nasadenie na školský server vrátane nastavenia nginx a prenosu zmien z PR #30 do vetvy production", owner: "Tím AI PARKY", deadline: "do konca roka 2026" },
      { title: "Oprava č. 9 pre dátum zberu a trvanlivosť je pripravená lokálne a čaká na zlúčenie", owner: "Tím AI PARKY" }
    ],
    planned: [
      { title: "Importovať a overiť historické ceny z CenySlovensko", owner: "Tím AI PARKY" },
      { title: "Vybrať produkty dostupné vo väčšine reťazcov, vykresliť grafy vývoja cien a overiť ich správnosť", owner: "Tím AI PARKY" },
      { title: "Požiadať Ministerstvo financií SR o súhlas s pravidelným zberom z cenyslovensko.sk", owner: "Tím AI PARKY" },
      { title: "Zdôvodniť výber kategórií a podkategórií a odhadnúť dennú a týždennú kapacitu úložiska", owner: "Tím AI PARKY" },
      { title: "Porovnať využitie GPU pri dávkovom spracovaní a pri spracovaní súbežne so zberom", owner: "Tím AI PARKY" },
      { title: "Dohodnúť čas zberu a pravidlo, ku ktorému dňu priradiť ceny po polnoci", owner: "Tím AI PARKY" },
      { title: "Pripraviť sebahodnotenie prínosu každého člena tímu", owner: "Tím AI PARKY" },
      { title: "V ďalšom semestri vyvíjať a testovať modely na predikciu cien", owner: "Tím AI PARKY" }
    ]
  },
  {
    week: 12,
    date: "3. 12. 2026",
    description: "Tím prepojil zber z kosik.sk a klasifikáciu modelom Qwen s denným archívom JSONL a importom do PostgreSQL. Na stretnutí sa dohodol na prechode z víkendového na denný zber a na rozšírení zdrojov cien.",
    completed: [
      { title: "REST služba a Docker Compose", owner: "Tím AI PARKY" },
      { title: "Rozdelenie 46 podkategórií medzi piatok, sobotu a nedeľu so začiatkom zberu o 23:00", owner: "Tím AI PARKY" },
      { title: "Crawler a scraper cien, balení a akcií", owner: "Tím AI PARKY" },
      { title: "Klasifikácia modelom Qwen a príznak ručnej kontroly", owner: "Tím AI PARKY" },
      { title: "Import JSONL do PostgreSQL bez duplikátov", owner: "Tím AI PARKY" },
      { title: "História cien a jednotkové ceny", owner: "Tím AI PARKY" },
      { title: "Automatické opakovanie a obnova po chybách", owner: "Tím AI PARKY" },
      { title: "Overenie importu na 89 reálnych produktoch a 215 úspešných testov", owner: "Tím AI PARKY" }
    ],
    inProgress: [
      { title: "Príprava SSH prístupu a nastavenie nginx na školskom serveri", owner: "Tím AI PARKY" },
      { title: "Zber dlhšej histórie cien", owner: "Tím AI PARKY" }
    ],
    planned: [
      { title: "Nasadiť aplikáciu na školský server", owner: "Tím AI PARKY", deadline: "do konca roka 2026" },
      { title: "Zbierať ceny zo všetkých kategórií Košíka každý deň", owner: "Tím AI PARKY" },
      { title: "Pridať údaje o produktoch a cenách z cenyslovensko.sk", owner: "Tím AI PARKY" },
      { title: "Určiť vlastné kategórie a podkategórie a upraviť Qwen tak, aby do nich zaraďoval produkty", owner: "Tím AI PARKY" },
      { title: "Dohodnúť pravidlá zálohovania databázy, prístupov a vydávania nových verzií", owner: "Tím AI PARKY" },
      { title: "Párovanie produktov medzi predajcami", owner: "Tím AI PARKY" },
      { title: "Prvé grafy, tabuľky a analýza zmien cien", owner: "Tím AI PARKY" }
    ]
  },
  {
    week: 9,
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
