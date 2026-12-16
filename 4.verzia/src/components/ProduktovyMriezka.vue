<script setup>
import ProduktovaKarta from './ProduktovaKarta.vue'
defineProps({ produkty: { type: Array, default: () => [] } })
const emit = defineEmits(['pridat'])
function posunutDoKosika(produkt) {
  emit('pridat', produkt)
}
</script>
<template><div class="produktova-mriezka"><ProduktovaKarta v-for="produkt in produkty" :key="produkt.id" :produkt="produkt" @pridat="posunutDoKosika" /></div></template>
