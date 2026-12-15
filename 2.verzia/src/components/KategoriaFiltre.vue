<script setup>
defineProps({ kategorie: { type: Array, default: () => [] }, modelValue: { type: String, default: 'Všetko' } })
defineEmits(['update:modelValue'])
</script>
<template>
  <div class="kategoria-filtre" aria-label="Filtrovať podľa kategórie">
    <button v-for="kategoria in kategorie" :key="kategoria" type="button" :class="{ vybrana: modelValue === kategoria }" :aria-pressed="modelValue === kategoria" @click="$emit('update:modelValue', kategoria)">{{ kategoria }}</button>
  </div>
</template>
