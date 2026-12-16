const sezonneFotografie = {
  zima: [
    { subor: 'zimny-jelen-skupina.jpg', miesto: ' Štrbské Pleso', url: import.meta.env.BASE_URL + 'fotky/zimny-jelen-skupina.jpg' },
    { subor: 'zimny-jelen-sneh.jpg', miesto: ' Západné Tatry – Roháče', url: import.meta.env.BASE_URL + 'fotky/zimny-jelen-sneh.jpg' },
    { subor: 'zimny-jelen-les.jpg', miesto: ' Malá Fatra – Vrátna dolina', url: import.meta.env.BASE_URL + 'fotky/zimny-jelen-les.jpg' },
    { subor: 'zimny-muflon.jpg', miesto: ' Veľká Fatra – Gaderská dolina', url: import.meta.env.BASE_URL + 'fotky/zimny-muflon.jpg' },
    { subor: 'zimny-rys.jpg', miesto: ' Vysoké Tatry – Tichá dolina', url: import.meta.env.BASE_URL + 'fotky/zimny-rys.jpg' }
  ],
  jar: [
    { subor: 'jar-srna-v-krikoch.jpg', miesto: ' Vysoké Tatry – Mengusovská dolina', url: import.meta.env.BASE_URL + 'fotky/jar-srna-v-krikoch.jpg' },
    { subor: 'jarna-veverica.jpg', miesto: ' Malá Fatra – Vrátna dolina', url: import.meta.env.BASE_URL + 'fotky/jarna-veverica.jpg' },
    { subor: 'jarna-hmlista-luka.jpg', miesto: ' Západné Tatry – Roháče', url: import.meta.env.BASE_URL + 'fotky/jarna-hmlista-luka.jpg' },
    { subor: 'jarna-srna-na-luke.jpg', miesto: ' Veľká Fatra – Gaderská dolina', url: import.meta.env.BASE_URL + 'fotky/jarna-srna-na-luke.jpg' },
    { subor: 'jarna-srna-na-chodniku.jpg', miesto: ' Vysoké Tatry – Štrbské Pleso', url: import.meta.env.BASE_URL + 'fotky/jarna-srna-na-chodniku.jpg' }
  ],
  leto: [
    { subor: 'letny-strakapoud.jpg', miesto: ' Vysoké Tatry – Rysy', url: import.meta.env.BASE_URL + 'fotky/letny-strakapoud.jpg' },
    { subor: 'letny-rys.jpg', miesto: ' Západné Tatry – Roháče', url: import.meta.env.BASE_URL + 'fotky/letny-rys.jpg' },
    { subor: 'letna-srna.jpg', miesto: ' Malá Fatra – Veľký Kriváň', url: import.meta.env.BASE_URL + 'fotky/letna-srna.jpg' },
    { subor: 'letny-medved.jpg', miesto: ' Veľká Fatra – Krížna', url: import.meta.env.BASE_URL + 'fotky/letny-medved.jpg' },
    { subor: 'letne-vlc-a.jpg', miesto: ' Vysoké Tatry – Mengusovská dolina', url: import.meta.env.BASE_URL + 'fotky/letne-vlc-a.jpg' }
  ],
  jesen: [
    { subor: 'jesenna-srna.jpg', miesto: ' Tatranská Javorina', url: import.meta.env.BASE_URL + 'fotky/jesenna-srna.jpg' },
    { subor: 'jesenny-jelen-v-hmle.jpg', miesto: ' Belianske Tatry – Monkova dolina', url: import.meta.env.BASE_URL + 'fotky/jesenny-jelen-v-hmle.jpg' },
    { subor: 'jesenny-medved.jpg', miesto: ' Malá Fatra – Kľačianska Magura', url: import.meta.env.BASE_URL + 'fotky/jesenny-medved.jpg' },
    { subor: 'jesenny-jelen-na-luke.jpg', miesto: ' Západné Tatry – Žiarska dolina', url: import.meta.env.BASE_URL + 'fotky/jesenny-jelen-na-luke.jpg' },
    { subor: 'jesenny-bazant.jpg', miesto: ' Veľká Fatra – Blatnická dolina', url: import.meta.env.BASE_URL + 'fotky/jesenny-bazant.jpg' }
  ]
}

export function ziskatObdobie(datum = new Date()) {
  const mesiac = datum.getMonth()

  if (mesiac === 11 || mesiac <= 1) return 'zima'
  if (mesiac >= 2 && mesiac <= 4) return 'jar'
  if (mesiac >= 5 && mesiac <= 7) return 'leto'
  return 'jesen'
}

export function ziskatFotografie(obdobie) {
  return sezonneFotografie[obdobie].map((fotografia) => {
    const subor = encodeURIComponent(fotografia.subor)
    const stranka = `https://commons.wikimedia.org/wiki/File:${subor.replaceAll('%20', '_')}`

    return {
      ...fotografia,
      zdroj: fotografia.url ? null : stranka,
      url: fotografia.url ?? `https://commons.wikimedia.org/wiki/Special:FilePath/${subor}?width=2000`
    }
  })
}
