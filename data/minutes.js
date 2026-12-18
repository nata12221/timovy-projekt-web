/*
 * ZÁPISNICE
 * ---------
 * Ako pridať zápisnicu:
 *   1. Nahraj PDF alebo DOCX do priečinka documents/minutes/
 *   2. Pridaj nový objekt do poľa nižšie (cesta "file" musí sedieť s názvom súboru).
 *   3. PDF sa dá zobraziť aj stiahnuť, DOCX iba stiahnuť.
 * Zápisnice sa zoradia automaticky od najnovšej (podľa "number").
 */
window.MINUTES = [
  {
    number: 1,
    title: "Prvé stretnutie tímu – návrh technického riešenia",
    date: "8. 10. 2026",
    author: "Natália Žilová",
    description: "Návrh zberu a kategorizácie dát pomocou scrapera a LLM, technické prostredie projektu, zdroje dát a požiadavky na webový výstup.",
    file: "documents/minutes/zapisnica-01-2026-10-08-natalia.pdf"
  },
  {
    number: 2,
    title: "Výber e-shopu a návrh dátového výstupu",
    date: "17. 10. 2026",
    author: "Martin Ljavo",
    description: "Výber e-shopu kosik.sk na prvé scrapovanie, diskusia o kategóriách mäsových výrobkov a návrh štruktúrovaného JSON výstupu z LLM.",
    file: "documents/minutes/zapisnica-02-2026-10-17.pdf"
  },
  {
    number: 3,
    title: "Prezentácia aktuálneho stavu projektu",
    date: "22. 10. 2026",
    author: "Natália Žilová",
    description: "Prezentácia rozpracovaného riešenia zadávateľom, zhodnotenie aktuálneho stavu a dohoda pokračovať v dlhodobých úlohách projektu.",
    file: "documents/minutes/zapisnica-03-2026-10-22.pdf"
  },
  {
    number: 4,
    title: "Crawler, scraper a plán ďalšieho zberu dát",
    date: "30. 10. 2026",
    author: "Nemanja Polić",
    description: "Stav scrapera pre kosik.sk, plán zberu dát, návrh crawlera a dávkového spracovania, databázové možnosti a rozdelenie úloh na ďalšie obdobie.",
    file: "documents/minutes/zapisnica-04-2026-10-30.pdf"
  },
  {
    number: 5,
    title: "Vymedzenie rozsahu projektu a plán zberu dát",
    date: "6. 10. 2026",
    author: "Natália Žilová",
    description: "Rozdelenie zadania na zber, spracovanie, analýzu a predikciu cien a určenie pravidelného zberu údajov ako priority prvého semestra.",
    file: "documents/minutes/zapisnica-05-2026-10-06.pdf"
  },
  {
    number: 6,
    title: "Návrh automatizovaného zberu z kosik.sk",
    date: "13. 10. 2026",
    author: "Natália Žilová",
    description: "Posúdenie Crawl4AI a Playwright, návrh požadovaných atribútov produktov a využitie modelu Qwen na jednotnú kategorizáciu.",
    file: "documents/minutes/zapisnica-06-2026-10-13.pdf"
  },
  {
    number: 7,
    title: "Databázové uloženie a historizácia cien",
    date: "22. 10. 2026",
    author: "Martin Ljavo",
    description: "Porovnanie PostgreSQL a MongoDB, oddelenie produktov od cenových pozorovaní a návrh surového archívu vo formáte JSONL.",
    file: "documents/minutes/zapisnica-07-2026-10-22.pdf"
  },
  {
    number: 8,
    title: "Crawler, dávkové spracovanie a víkendový zber",
    date: "28. 10. 2026",
    author: "Nemanja Polić",
    description: "Návrh crawlera produktov, dávkového spracovania, obmedzenia frekvencie požiadaviek a rozdelenia zberu medzi víkendové dni.",
    file: "documents/minutes/zapisnica-08-2026-10-28.pdf"
  },
  {
    number: 9,
    title: "Stav systému a pripravenosť na nasadenie",
    date: "3. 12. 2026",
    author: "Natália Žilová",
    description: "Víkendový zber zo 46 podkategórií na kosik.sk, klasifikácia modelom Qwen, import z JSONL do PostgreSQL a príprava nasadenia na školský server.",
    file: "documents/minutes/zapisnica-09-2026-12-03.pdf"
  },
  {
    number: 10,
    title: "Prechod na denný zber a vlastné kategórie produktov",
    date: "3. 12. 2026",
    author: "Martin Ljavo",
    description: "Tím sa dohodol na zbere zo všetkých kategórií počas celého týždňa, pridaní cien z CenySlovensko a vlastných pravidlách triedenia pre Qwen. Cieľom je nasadiť aplikáciu na školský server do konca roka.",
    file: "documents/minutes/zapisnica-10-2026-12-03.pdf"
  },
  {
    number: 11,
    title: "Plán analýzy cien v siedmich obchodných reťazcoch",
    date: "18. 12. 2026",
    author: "Natália Žilová",
    description: "Dohoda o importe histórie cien z CenySlovensko a príprave grafov. Tím riešil aj výber produktov, kapacitu úložiska a lepšie využitie GPU.",
    file: "documents/minutes/zapisnica-11-2026-12-18.pdf"
  }
];
