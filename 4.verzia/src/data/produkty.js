export const kategorie = ['Všetko', 'Nohavice', 'Košele', 'Bundy a mikiny', 'Doplnky']
const priecinokObrazkov = import.meta.env.BASE_URL + 'fotky/'

export const produkty = [
  { id: 1, nazov: 'Maskáčové nohavice OVERLAND', kategoria: 'Nohavice', cena: 69.95, obrazok: priecinokObrazkov + 'nohavice-overland.jpg', znacka: 'OVERLAND', popis: 'Poľovnícke nohavice s maskáčovým vzorom.' },
  { id: 2, nazov: 'Kockovaná košeľa TRACHTEN', kategoria: 'Košele', cena: 39.95, obrazok: priecinokObrazkov + 'kosela-trachten.jpg', znacka: 'TRACHTEN', popis: 'Pánska košeľa v zelenom károvanom vzore.' },
  { id: 3, nazov: 'Fleecová mikina UNIVERS', kategoria: 'Bundy a mikiny', cena: 39, obrazok: priecinokObrazkov + 'mikina-univers.jpg', znacka: 'UNIVERS', popis: 'Olivová fleecová mikina s krátkym zipsom.' },
  { id: 4, nazov: 'Šiltovka s výšivkou jeleňa', kategoria: 'Doplnky', cena: 29.95, obrazok: priecinokObrazkov + 'siltovka-jelen.jpg', znacka: 'Poľovnícke doplnky', popis: 'Zelená šiltovka s výšivkou jeleňa.' },
  { id: 5, nazov: 'Vlnený poľovnícky klobúk', kategoria: 'Doplnky', cena: 49.9, obrazok: priecinokObrazkov + 'klobuk-vlneny.jpg', znacka: 'Poľovnícke doplnky', popis: 'Klobúk z vlnenej plsti s ozdobnou šnúrou.' },
  { id: 6, nazov: 'Maskáčová bunda HART STILK-HXT', kategoria: 'Bundy a mikiny', cena: 129.95, obrazok: priecinokObrazkov + 'bunda-hart-stilk.jpg', znacka: 'HART', popis: 'Kapucňová bunda HART s maskovacím vzorom Pixel Forest.' },
  { id: 7, nazov: 'Zateplená bunda HART SKADE-J', kategoria: 'Bundy a mikiny', cena: 189.99, obrazok: priecinokObrazkov + 'bunda-hart-olivova.jpg', znacka: 'HART', popis: 'Olivovohnedá poľovnícka bunda s kapucňou a praktickými vreckami.' },
  { id: 8, nazov: 'Olivové poľovnícke nohavice HART', kategoria: 'Nohavice', cena: 109.95, obrazok: priecinokObrazkov + 'nohavice-hart.jpg', znacka: 'HART', popis: 'Olivové nohavice HART s tmavými zosilnenými panelmi.' },
  { id: 9, nazov: 'Kockovaná košeľa TOM COLLINS', kategoria: 'Košele', cena: 39.95, obrazok: priecinokObrazkov + 'kosela-tom-collins.jpg', znacka: 'TOM COLLINS', popis: 'Zelená pánska košeľa s károvaným vzorom a náprsnými vreckami.' }
]
