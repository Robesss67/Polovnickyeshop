<script setup>
import { RouterView } from 'vue-router'
import HlavickaStranky from './components/HlavickaStranky.vue'
import PataStranky from './components/PataStranky.vue'
</script>
<template>
  <HlavickaStranky />
  <main><RouterView /></main>
  <PataStranky />
</template>
