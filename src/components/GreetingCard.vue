<script setup>
import { wedding } from '../config/wedding.js'
import { fullDate, weekday } from '../utils/dates.js'
import PaperCard from './PaperCard.vue'
import SprigDivider from './SprigDivider.vue'
</script>

<template>
  <PaperCard>
    <p class="devanagari nepali" lang="ne">प्रिय आफन्त तथा साथीहरू</p>
    <h2>Dear family &amp; friends</h2>
    <SprigDivider />
    <p class="lead">
      One life was never going to be enough to thank you. So we are joining two, and asking you to watch us begin.
    </p>
    <p class="date">{{ fullDate(wedding.ceremonyDate) }}</p>
    <p class="label place">{{ weekday(wedding.ceremonyAt) }} · {{ wedding.city }}</p>
  </PaperCard>
</template>

<style scoped>
.nepali,
.place {
  color: var(--terracotta-text);
}

h2 {
  margin-top: 10px;
  font-size: clamp(34px, 9.5vw, 48px);
}

.lead {
  max-width: 22em;
  margin: 0 auto;
  font: 400 21px/1.45 var(--serif);
}

.date {
  margin-top: 20px;
  font: 300 clamp(38px, 12vw, 68px) / 1 var(--serif);
  font-variant-numeric: lining-nums;
  white-space: nowrap;
}

.place {
  margin-top: 10px;
}
</style>
