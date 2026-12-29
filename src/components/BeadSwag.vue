<script setup>
const BEAD_COUNT = 25
const COLOURS = ['bM', 'bY', 'bR', 'bY']

// Strung along a shallow curve, like a garland hung over a doorway.
const beads = Array.from({ length: BEAD_COUNT }, (_, index) => {
  const fromMiddle = (index / (BEAD_COUNT - 1)) * 2 - 1
  return {
    symbol: `#${COLOURS[index % COLOURS.length]}`,
    x: 150 + fromMiddle * 140 - 6.5,
    y: 40 - fromMiddle ** 2 * 32 - 3,
  }
})
</script>

<template>
  <svg viewBox="0 0 300 56" aria-hidden="true">
    <use v-for="bead in beads" :key="bead.x" :href="bead.symbol" :x="bead.x" :y="bead.y" width="13" height="13" />
  </svg>
</template>
