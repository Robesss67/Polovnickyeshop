<script setup>
defineProps({ ikona: { type: String, required: true }, nadpis: { type: String, required: true }, text: { type: String, required: true } })
</script>
<template><article class="vyhoda"><span class="vyhoda-ikona">{{ ikona }}</span><div><h3>{{ nadpis }}</h3><p>{{ text }}</p></div></article></template>
