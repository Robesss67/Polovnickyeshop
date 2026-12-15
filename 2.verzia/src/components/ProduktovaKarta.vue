<script setup>
const props = defineProps({
  produkt: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['pridat'])

function pridatDoKosika() {
  emit('pridat', props.produkt)
}
</script>

<template>
  <article class="produktova-karta">
    <div class="produktova-fotografia">
      <img :src="produkt.obrazok" :alt="produkt.nazov" loading="lazy" />
      <span class="znacka-produktu">{{ produkt.znacka }}</span>
    </div>
    <div class="produktove-informacie">
      <span class="produktova-kategoria">{{ produkt.kategoria }}</span>
      <h2>{{ produkt.nazov }}</h2>
      <p>{{ produkt.popis }}</p>
      <div class="produktova-pata">
        <strong>{{ produkt.cena.toFixed(2).replace('.', ',') }} €</strong>
        <div class="produktove-akcie">
          <button type="button" class="do-kosika" @click="pridatDoKosika">Do košíka <span>+</span></button>
          <RouterLink :to="{ path: '/kontakt', query: { produkt: produkt.nazov } }">Záujem</RouterLink>
        </div>
      </div>
    </div>
  </article>
</template>
