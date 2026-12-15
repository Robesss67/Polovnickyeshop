<script setup>
import { computed, ref } from 'vue'
import KategoriaFiltre from '../components/KategoriaFiltre.vue'
import ProduktovyMriezka from '../components/ProduktovyMriezka.vue'
import { kategorie, produkty } from '../data/produkty'
import { useKosikStore } from '../stores/kosik'

const vybranaKategoria = ref('Všetko')
const hladanyText = ref('')
const zoradenie = ref('odporucane')
const kosik = useKosikStore()
function pridatDoKosika(produkt) {
  kosik.pridatDoKosika(produkt)
}
const zobrazeneProdukty = computed(() => {
  const filtrované = produkty.filter((produkt) => {
    const zhodaKategorie = vybranaKategoria.value === 'Všetko' || produkt.kategoria === vybranaKategoria.value
    const hladanyVyraz = hladanyText.value.trim().toLocaleLowerCase('sk')
    const zhodaTextu = [produkt.nazov, produkt.znacka, produkt.kategoria].join(' ').toLocaleLowerCase('sk').includes(hladanyVyraz)
    return zhodaKategorie && zhodaTextu
  })
  if (zoradenie.value === 'cena-nizka') return [...filtrované].sort((a, b) => a.cena - b.cena)
  if (zoradenie.value === 'cena-vysoka') return [...filtrované].sort((a, b) => b.cena - a.cena)
  return filtrované
})
</script>
<template>
  <section class="stranka-uvod katalo-uvod"><div class="obal"><div class="drobky"><RouterLink to="/">Domov</RouterLink><span>/</span><span>Katalóg</span></div><span class="nadpis-maly tmavy">Výbava do prírody</span><h1>Poľovnícky katalóg</h1><p>Oblečenie a doplnky na vaše výpravy do prírody.</p></div></section>
  <section class="obal katalog-obsah">
    <div class="katalog-hlavicka"><div><span class="pocet-vysledkov">{{ zobrazeneProdukty.length }} produktov</span><KategoriaFiltre v-model="vybranaKategoria" :kategorie="kategorie" /></div>
      <div class="katalog-nastroje"><label class="hladanie"><span aria-hidden="true">⌕</span><input v-model="hladanyText" type="search" placeholder="Hľadať výbavu" aria-label="Hľadať výbavu" /></label>
        <label class="zoradenie">Zoradiť<select v-model="zoradenie" aria-label="Zoradiť produkty"><option value="odporucane">Odporúčané</option><option value="cena-nizka">Cena od najnižšej</option><option value="cena-vysoka">Cena od najvyššej</option></select></label></div>
    </div>
    <ProduktovyMriezka v-if="zobrazeneProdukty.length" :produkty="zobrazeneProdukty" @pridat="pridatDoKosika" />
    <div v-else class="bez-vysledkov"><h2>Nenašli sme žiadne produkty</h2><p>Skúste zmeniť hľadaný výraz alebo vybranú kategóriu.</p><button type="button" class="textove-tlacidlo" @click="hladanyText = ''; vybranaKategoria = 'Všetko'">Zobraziť celý katalóg</button></div>
  </section>
</template>
