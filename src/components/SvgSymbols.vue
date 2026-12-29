<script setup>
import symbols from '../assets/art/symbols.svg?raw'
</script>

<template>
  <!-- Not display: none, which would disable the gradients inside. -->
  <svg class="symbols" width="0" height="0" aria-hidden="true"><defs v-html="symbols" /></svg>
</template>

<style scoped>
.symbols {
  position: absolute;
}
</style>
