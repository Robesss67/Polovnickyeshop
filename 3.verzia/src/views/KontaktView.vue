<script setup>
import { computed, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
const cesta = useRoute()
const odoslane = ref(false)
const produkt = computed(() => typeof cesta.query.produkt === 'string' ? cesta.query.produkt : '')
const formular = reactive({ meno: '', email: '', predmet: produkt.value ? 'Záujem o produkt: ' + produkt.value : '', sprava: '' })
function odoslatFormular() { odoslane.value = true; formular.meno = ''; formular.email = ''; formular.predmet = ''; formular.sprava = '' }
</script>
<template>
  <section class="stranka-uvod kontakt-uvod"><div class="obal"><div class="drobky"><RouterLink to="/">Domov</RouterLink><span>/</span><span>Kontakt</span></div><span class="nadpis-maly tmavy">Napíšte nám</span><h1>Kontakt</h1><p>Máte otázku k výbave? Pošlite nám správu cez formulár.</p></div></section>
  <section class="obal kontakt-obsah">
    <form class="kontakt-formular" @submit.prevent="odoslatFormular">
      <h2>Kontaktný formulár</h2><p v-if="odoslane" class="uspech-spravy" role="status">Ďakujeme. Formulár bol vyplnený.</p>
      <label for="meno">Meno</label><input id="meno" v-model="formular.meno" autocomplete="name" required placeholder="Vaše meno" />
      <label for="email">E-mail</label><input id="email" v-model="formular.email" type="email" autocomplete="email" required placeholder="vas@email.sk" />
      <label for="predmet">Predmet</label><input id="predmet" v-model="formular.predmet" required placeholder="Téma správy" />
      <label for="sprava">Správa</label><textarea id="sprava" v-model="formular.sprava" required rows="5" placeholder="Napíšte nám svoju otázku"></textarea>
      <button class="tlacidlo" type="submit">Odoslať správu <span>→</span></button>
      <small>Ukážkový formulár. Správa sa zatiaľ neodosiela na server.</small>
    </form>
    <aside class="kontakt-poznamka">
      <span class="vyhoda-ikona">✉</span>
      <h2>Sme tu pre vás</h2>
      <p>Ak sa zaujímate o konkrétny produkt, môžete prejsť na formulár priamo z jeho karty v katalógu.</p>
      <div class="kontakt-udaje">
        <div><span class="kontakt-udajny-nadpis">Adresa</span><address>Nitra, Fraňa Mojtu 15</address></div>
        <div><span class="kontakt-udajny-nadpis">Telefón</span><a href="tel:+421999999999">+421 999 999 999</a></div>
        <div><span class="kontakt-udajny-nadpis">E-mail</span><a href="mailto:wildgearshop@gmail.com">wildgearshop@gmail.com</a></div>
      </div>
    </aside>
  </section>
</template>
