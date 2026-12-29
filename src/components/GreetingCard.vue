<script setup>
import { wedding } from '../config/wedding.js'
import { dottedDate, weekday } from '../utils/dates.js'
import PaperCard from './PaperCard.vue'
import SprigDivider from './SprigDivider.vue'
</script>

<template>
  <PaperCard>
    <p class="devanagari nepali" lang="ne">प्रिय आफन्त तथा साथीहरू</p>
    <h2>Dear family &amp; friends</h2>
    <SprigDivider />
    <p class="lead">
      Whatever we know of love, we stole from you: from your kitchens, your scoldings, your prayers. Come and see what
      we made of it.
    </p>
    <p class="date">{{ dottedDate(wedding.ceremonyAt, '2-digit') }}</p>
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
  font: 300 clamp(42px, 13.5vw, 72px) / 1 var(--serif);
  letter-spacing: 0.04em;
  white-space: nowrap;
}

.place {
  margin-top: 10px;
}
</style>
