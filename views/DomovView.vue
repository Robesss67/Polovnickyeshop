<script setup>
import IkonaVyhody from '../components/IkonaVyhody.vue'

const vyhody = [
  { ikona: '✳', nadpis: 'Starostlivo vybrané', text: 'Každý kúsok vyberáme s ohľadom na kvalitu a dlhú životnosť.' },
  { ikona: '⌂', nadpis: 'Osobný prístup', text: 'Radi poradíme s výberom výbavy pre vaše výpravy.' },
  { ikona: '♧', nadpis: 'S úctou k prírode', text: 'Podporujeme zodpovedný pobyt v prírode a miestne tradície.' }
]
</script>
<template>
  <section class="uvod">
    <div class="uvod-pozadie"></div>
    <div class="obal uvod-obsah">
      <span class="nadpis-maly">Do lesa s istotou</span>
      <h1>Každá výprava<br />začína dobrou <em>výbavou.</em></h1>
      <p>Premyslený výber pre tých, ktorí sa v prírode cítia doma. Kvalita, na ktorú sa môžete spoľahnúť.</p>
      <div class="uvod-akcie"><RouterLink to="/katalog" class="tlacidlo">Otvoriť katalóg <span>→</span></RouterLink></div>
      <div class="uvod-citat"><span>„</span><p>V lese sa počíta každý detail.</p><small>Filozofia WildGear</small></div>
    </div>
    <div class="uvod-popis-fotky">Malé Karpaty · skoré jesenné ráno</div>
  </section>
  <section class="obal benefity"><IkonaVyhody v-for="vyhoda in vyhody" :key="vyhoda.nadpis" v-bind="vyhoda" /></section>
</template>
