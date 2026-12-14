<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
const cesta = useRoute()
const menuOtvorene = ref(false)
const odkazy = [{ text: 'Domov', cesta: '/' }, { text: 'Katalóg', cesta: '/katalog' }, { text: 'O projekte', cesta: '/o-projekte' }, { text: 'Kontakt', cesta: '/kontakt' }]
</script>
<template>
  <header class="hlavicka"><div class="horna-linka"><span>Výbava, na ktorú sa v lese môžete spoľahnúť</span></div><div class="hlavicka-hlavna obal">
    <RouterLink class="znacka" to="/" aria-label="WildGear – domov"><span class="znacka-ikona">W</span><span>WILD<span class="znacka-druhy">GEAR</span></span></RouterLink>
    <nav class="navigacia" :class="{ 'navigacia-otvorena': menuOtvorene }" aria-label="Hlavná navigácia"><RouterLink v-for="odkaz in odkazy" :key="odkaz.cesta" :to="odkaz.cesta" :class="{ aktivny: cesta.path === odkaz.cesta }" @click="menuOtvorene = false">{{ odkaz.text }}</RouterLink></nav>
    <div class="hlavicka-akcie"><button class="menu-tlacidlo" aria-label="Otvoriť menu" @click="menuOtvorene = !menuOtvorene">☰</button></div>
  </div></header>
</template>
