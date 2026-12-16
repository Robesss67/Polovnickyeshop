const sezonneFotografie = {
  zima: [
    { subor: 'baran-muflon-v-zime.jpg', miesto: ' Štrbské Pleso', url: '/fotky/baran-muflon-v-zime.jpg' },
    { subor: 'daniele-v-zasnezenom-lese.jpg', miesto: ' Západné Tatry – Roháče', url: '/fotky/daniele-v-zasnezenom-lese.jpg' },
    { subor: 'daniel-v-zime.jpg', miesto: ' Malá Fatra – Vrátna dolina', url: '/fotky/daniel-v-zime.jpg' },
    { subor: 'rysy-v-zasnezenom-lese.jpg', miesto: ' Veľká Fatra – Gaderská dolina', url: '/fotky/rysy-v-zasnezenom-lese.jpg' },
    { subor: 'mlada-jelenica-v-zime.jpg', miesto: ' Vysoké Tatry – Tichá dolina', url: '/fotky/mlada-jelenica-v-zime.jpg' }
  ],
  jar: [
    { subor: 'rys-ostrovid-v-prirode.jpg', miesto: ' Vysoké Tatry – Mengusovská dolina', url: '/fotky/rys-ostrovid-v-prirode.jpg' },
    { subor: 'srna-na-luke.jpg', miesto: ' Malá Fatra – Vrátna dolina', url: '/fotky/srna-na-luke.jpg' },
    { subor: 'cierno-cerveny-vtacik.jpg', miesto: ' Západné Tatry – Roháče', url: '/fotky/cierno-cerveny-vtacik.jpg' },
    { subor: 'drozd-kamenar.jpg', miesto: ' Veľká Fatra – Gaderská dolina', url: '/fotky/drozd-kamenar.jpg' },
    { subor: 'veverica-pri-vode.jpg', miesto: ' Vysoké Tatry – Štrbské Pleso', url: '/fotky/veverica-pri-vode.jpg' }
  ],
  leto: [
    { subor: 'cierny-vtacik-na-skale.jpg', miesto: ' Vysoké Tatry – Rysy', url: '/fotky/cierny-vtacik-na-skale.jpg' },
    { subor: 'jelen-v-letnej-prirode.jpg', miesto: ' Západné Tatry – Roháče', url: '/fotky/jelen-v-letnej-prirode.jpg' },
    { subor: 'jelen-na-luke.jpg', miesto: ' Malá Fatra – Veľký Kriváň', url: '/fotky/jelen-na-luke.jpg' },
    { subor: 'oddychujuci-jelen.jpg', miesto: ' Veľká Fatra – Krížna', url: '/fotky/oddychujuci-jelen.jpg' },
    { subor: 'medved-v-lese.jpg', miesto: ' Vysoké Tatry – Mengusovská dolina', url: '/fotky/medved-v-lese.jpg' }
  ],
  jesen: [
    { subor: 'medved-v-jesennom-lese.jpg', miesto: ' Tatranská Javorina', url: '/fotky/medved-v-jesennom-lese.jpg' },
    { subor: 'syzel-na-luke.jpg', miesto: ' Belianske Tatry – Monkova dolina', url: '/fotky/syzel-na-luke.jpg' },
    { subor: 'daniel-v-jesennom-lese.jpg', miesto: ' Malá Fatra – Kľačianska Magura', url: '/fotky/daniel-v-jesennom-lese.jpg' },
    { subor: 'jelene-v-hmlistom-udoli.jpg', miesto: ' Západné Tatry – Žiarska dolina', url: '/fotky/jelene-v-hmlistom-udoli.jpg' },
    { subor: 'bažant-v-prirode.jpg', miesto: ' Veľká Fatra – Blatnická dolina', url: '/fotky/bažant-v-prirode.jpg' }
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
