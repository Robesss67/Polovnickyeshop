<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import ProduktovyMriezka from '../components/ProduktovyMriezka.vue'
import IkonaVyhody from '../components/IkonaVyhody.vue'
import { produkty } from '../data/produkty'
import { ziskatFotografie, ziskatObdobie } from '../data/uvodneFotografie'
import { useKosikStore } from '../stores/kosik'

const kosik = useKosikStore()
// null = aktuálny mesiac , pre testovanie staci prepisat null na cislo mesiacu 
const rucneZvolenyMesiac = 9
const dnes = new Date()
const obdobie = ref(ziskatObdobie(rucneZvolenyMesiac
  ? new Date(dnes.getFullYear(), rucneZvolenyMesiac - 1, 15)
  : dnes))
const indexFotografie = ref(0)
const fotografie = computed(() => ziskatFotografie(obdobie.value))
const aktualnaFotografia = computed(() => fotografie.value[indexFotografie.value])
let casovacPrezentacie
let poziadavkaFotografie = 0
const nacitavaneFotografie = new Map()

function pridatDoKosika(produkt) {
  kosik.pridatDoKosika(produkt)
}

function prednacitatFotografiu(fotografia) {
  if (nacitavaneFotografie.has(fotografia.url)) return nacitavaneFotografie.get(fotografia.url)

  const nacitanie = new Promise((vyriesit) => {
    const obrazok = new Image()
    obrazok.onload = () => obrazok.decode().catch(() => {}).then(() => vyriesit(true))
    obrazok.onerror = () => {
      nacitavaneFotografie.delete(fotografia.url)
      vyriesit(false)
    }
    obrazok.src = fotografia.url
  })

  nacitavaneFotografie.set(fotografia.url, nacitanie)
  return nacitanie
}

function naplanovatDalsiuFotografiu() {
  window.clearTimeout(casovacPrezentacie)
  casovacPrezentacie = window.setTimeout(() => {
    zobrazitFotografiu((indexFotografie.value + 1) % fotografie.value.length)
  }, 6000)
}

async function zobrazitFotografiu(index) {
  window.clearTimeout(casovacPrezentacie)
  const poziadavka = ++poziadavkaFotografie
  const pripravena = await prednacitatFotografiu(fotografie.value[index])

  if (poziadavka === poziadavkaFotografie && pripravena) {
    indexFotografie.value = index
  }

  naplanovatDalsiuFotografiu()
}

const vyhody = [
  { ikona: '✳', nadpis: 'Starostlivo vybrané', text: 'Každý kúsok vyberáme s ohľadom na kvalitu a dlhú životnosť.' },
  { ikona: '⌂', nadpis: 'Osobný prístup', text: 'Radi poradíme s výberom výbavy pre vaše výpravy.' },
  { ikona: '♧', nadpis: 'S úctou k prírode', text: 'Podporujeme zodpovedný pobyt v prírode a miestne tradície.' }
]

onMounted(() => prednacitatFotografiu(aktualnaFotografia.value).then(naplanovatDalsiuFotografiu))

onUnmounted(() => {
  window.clearTimeout(casovacPrezentacie)
})
</script>
<template>
  <section class="uvod">
    <div class="uvod-pozadie" aria-hidden="true">
      <Transition name="fotografia">
        <img :key="aktualnaFotografia.url" :src="aktualnaFotografia.url" alt="" />
      </Transition>
    </div>
    <div class="obal uvod-obsah">
      <span class="nadpis-maly">Do lesa s istotou</span>
      <h1>Každá výprava<br />začína dobrou <em>výbavou.</em></h1>
      <p>Premyslený výber pre tých, ktorí sa v prírode cítia doma. Kvalita, na ktorú sa môžete spoľahnúť.</p>
      <div class="uvod-akcie"><RouterLink to="/katalog" class="tlacidlo">Otvoriť katalóg <span>→</span></RouterLink></div>
      <div class="uvod-citat"><span>„</span><p>V lese sa počíta každý detail.</p><small>Filozofia WildGear</small></div>
    </div>
    <a v-if="aktualnaFotografia.zdroj" class="uvod-popis-fotky" :href="aktualnaFotografia.zdroj" target="_blank" rel="noreferrer" :title="`Otvoriť zdroj fotografie: ${aktualnaFotografia.subor}`">{{ aktualnaFotografia.miesto }}</a>
    <span v-else class="uvod-popis-fotky">{{ aktualnaFotografia.miesto }}</span>
    <div class="uvod-prezentacia" aria-label="Výber fotografií podľa aktuálneho ročného obdobia">
      <button
        v-for="(fotografia, index) in fotografie"
        :key="fotografia.subor"
        type="button"
        :class="{ aktivna: index === indexFotografie }"
        :aria-label="`Zobraziť fotografiu ${index + 1} z 5`"
        :aria-current="index === indexFotografie ? 'true' : undefined"
        @click="zobrazitFotografiu(index)"
      ></button>
    </div>
  </section>
  <div class="domov-prirodna-pozadia">
    <section class="obal benefity"><IkonaVyhody v-for="vyhoda in vyhody" :key="vyhoda.nadpis" v-bind="vyhoda" /></section>
    <section class="sekcia obal domov-produkty">
      <div class="sekcia-hlavicka">
        <div><span class="nadpis-maly tmavy">Z katalógu</span><h2>Odporúčaná výbava</h2><p>Niekoľko kúskov z našej aktuálnej ponuky.</p></div>
        <RouterLink to="/katalog" class="textovy-odkaz tmavy-odkaz">Celý katalóg <span>→</span></RouterLink>
      </div>
      <ProduktovyMriezka :produkty="produkty.slice(0, 4)" @pridat="pridatDoKosika" />
    </section>
  </div>
</template>
