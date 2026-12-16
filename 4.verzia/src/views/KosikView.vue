<script setup>
import { useKosikStore } from '../stores/kosik'

const kosik = useKosikStore()
const formatovatCenu = (cena) => new Intl.NumberFormat('sk-SK', { style: 'currency', currency: 'EUR' }).format(cena)
</script>

<template>
  <section class="stranka-uvod">
    <div class="obal">
      <div class="drobky"><RouterLink to="/">Domov</RouterLink><span>/</span><span>Košík</span></div>
      <span class="nadpis-maly tmavy">Váš výber</span>
      <h1>Nákupný košík</h1>
      <p>Tu nájdete produkty, ktoré ste si vybrali.</p>
    </div>
  </section>
  <section class="obal obsah-kosika">
    <div v-if="!kosik.polozky.length" class="prazdny-kosik">
      <span class="ikona-prazdneho-kosika">＋</span>
      <h2>Košík je zatiaľ prázdny</h2>
      <p>Prezrite si katalóg a vyberte si výbavu.</p>
      <RouterLink to="/katalog" class="tlacidlo">Otvoriť katalóg <span>→</span></RouterLink>
    </div>
    <template v-else>
      <div class="polozky-kosika">
        <article v-for="polozka in kosik.polozky" :key="polozka.id" class="polozka-kosika">
          <img :src="polozka.obrazok" :alt="polozka.nazov" />
          <div class="detail-polozky">
            <span class="produktova-kategoria">{{ polozka.kategoria }}</span>
            <h2>{{ polozka.nazov }}</h2>
            <span class="cena-polozky">{{ formatovatCenu(polozka.cena) }} / ks</span>
          </div>
          <div class="ovladanie-mnozstva" :aria-label="'Množstvo produktu ' + polozka.nazov">
            <button type="button" :aria-label="'Odobrať jeden kus: ' + polozka.nazov" @click="kosik.zmenitMnozstvo(polozka.id, polozka.mnozstvo - 1)">−</button>
            <span>{{ polozka.mnozstvo }}</span>
            <button type="button" :aria-label="'Pridať jeden kus: ' + polozka.nazov" @click="kosik.zmenitMnozstvo(polozka.id, polozka.mnozstvo + 1)">+</button>
          </div>
          <strong class="medzisucet-polozky">{{ formatovatCenu(polozka.cena * polozka.mnozstvo) }}</strong>
          <button type="button" class="odstranit-polozku" :aria-label="'Odstrániť z košíka: ' + polozka.nazov" @click="kosik.odstranitZKosika(polozka.id)">Odstrániť</button>
        </article>
      </div>
      <aside class="sucet-kosika">
        <div><span>Počet kusov</span><strong>{{ kosik.pocetPoloziek }}</strong></div>
        <div class="celkova-suma"><span>Spolu</span><strong>{{ formatovatCenu(kosik.celkovaCena) }}</strong></div>
        <p>Ide o ukážkový košík. Objednávku zatiaľ nie je možné odoslať.</p>
        <RouterLink to="/katalog" class="textovy-odkaz tmavy-odkaz">Pokračovať vo výbere <span>→</span></RouterLink>
        <button type="button" class="textove-tlacidlo" @click="kosik.vymazatKosik">Vyprázdniť košík</button>
      </aside>
    </template>
  </section>
</template>
