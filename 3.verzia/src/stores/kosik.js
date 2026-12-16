import { reactive, watch } from 'vue'

const klucUloziska = 'wildgear-kosik-v1'

function nacitatPolozky() {
  try {
    const ulozene = localStorage.getItem(klucUloziska)
    return ulozene ? JSON.parse(ulozene) : []
  } catch {
    return []
  }
}

const stavKosika = reactive({
  polozky: nacitatPolozky(),
  get pocetPoloziek() {
    return this.polozky.reduce((spolu, polozka) => spolu + polozka.mnozstvo, 0)
  },
  get celkovaCena() {
    return this.polozky.reduce((spolu, polozka) => spolu + polozka.cena * polozka.mnozstvo, 0)
  },
  pridatDoKosika(produkt) {
    const polozka = this.polozky.find((riadok) => riadok.id === produkt.id)
    if (polozka) {
      polozka.mnozstvo += 1
      return
    }
    this.polozky.push({ ...produkt, mnozstvo: 1 })
  },
  zmenitMnozstvo(id, mnozstvo) {
    const polozka = this.polozky.find((riadok) => riadok.id === id)
    if (!polozka) return
    if (mnozstvo <= 0) {
      this.odstranitZKosika(id)
      return
    }
    polozka.mnozstvo = mnozstvo
  },
  odstranitZKosika(id) {
    this.polozky = this.polozky.filter((polozka) => polozka.id !== id)
  },
  vymazatKosik() {
    this.polozky = []
  }
})

watch(() => stavKosika.polozky, (novePolozky) => {
  localStorage.setItem(klucUloziska, JSON.stringify(novePolozky))
}, { deep: true })

export function useKosikStore() {
  return stavKosika
}
