<script setup>
const instagramOdkaz = 'https://www.instagram.com/naturebyrobesz/'
const fotografiaProjektu = `${import.meta.env.BASE_URL}fotky/instagramovy-jelen.jpg`
</script>

<template>
  <section class="stranka-uvod projekt-uvod">
    <div class="obal">
      <div class="drobky"><RouterLink to="/">Domov</RouterLink><span>/</span><span>O projekte</span></div>
      <span class="nadpis-maly tmavy">Príbeh WildGear</span>
      <h1>Z lásky k poľovníctvu<br />a prírode.</h1>
      <p>Projekt, v ktorom sa stretáva poctivá výbava, tiché chvíle v lese a túžba zachytiť ich vo fotografii.</p>
    </div>
  </section>

  <section class="obal projekt-pribeh">
    <div class="projekt-pribeh-text">
      <span class="nadpis-maly tmavy">Kto som a prečo vznikol projekt</span>
      <h2>Mladý poľovník.<br />Prírodný fotograf.</h2>
      <p>Som mladý poľovník a prírodný fotograf. Poľovníctvo je mojím koníčkom a príroda miestom, kam sa rád vraciam. Baví ma pozorovať zvieratá, vnímať les v každom ročnom období a fotoaparátom zachytiť okamihy, ktoré by inak rýchlo pominuli.</p>
      <p>WildGear vznikol z tejto vášne. Chcel som vytvoriť projekt pre ľudí, ktorí majú radi pobyt v prírode a hľadajú výbavu, na ktorú sa môžu spoľahnúť. Zároveň chcem fotografiami pripomínať, aké krásne a krehké je prírodné prostredie, ktoré nás inšpiruje.</p>
      <p>Verím, že dobrá výprava sa začína rešpektom k prírode, zodpovedným prístupom a výbavou, ktorá vás podrží.</p>
      <RouterLink to="/katalog" class="tlacidlo projekt-tlacidlo">Pozrieť výbavu <span>→</span></RouterLink>
    </div>

    <div class="projekt-pravy-stlpec">
      <figure class="projekt-fotografia">
        <img :src="fotografiaProjektu" alt="Daniel ukrytý medzi stromami" />
        <figcaption>Najkrajšie okamihy sa dejú potichu.</figcaption>
      </figure>

      <aside class="projekt-instagram">
        <span class="instagram-znak" aria-hidden="true">@</span>
        <span class="nadpis-maly">Zo života v prírode</span>
        <h2>Poďme zostať v kontakte.</h2>
        <p>Na Instagrame budem zdieľať svoje výpravy, fotografie a malé príbehy z lesa.</p>
        <a v-if="instagramOdkaz" :href="instagramOdkaz" target="_blank" rel="noreferrer" class="instagram-odkaz">@naturebyrobesz · Sledovať na Instagrame <span>↗</span></a>
        <span v-else class="instagram-placeholder">Miesto na odkaz k tvojmu Instagramu</span>
      </aside>
    </div>
  </section>
</template>
