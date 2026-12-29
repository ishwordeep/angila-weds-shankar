<script setup>
import { wedding } from '../config/wedding.js'
</script>

<template>
  <span translate="no">
    {{ wedding.bride.firstName }} <span class="ampersand">&amp;</span>
    <span class="groom">{{ wedding.groom.firstName }}</span>
  </span>
</template>

<style scoped>
.ampersand {
  font-family: var(--script);
  font-size: 0.95em;
  letter-spacing: 0;
}
</style>
