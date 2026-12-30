<script setup>
import { phoneLink } from '../utils/links.js'

defineProps({
  side: { type: String, required: true },
  person: { type: Object, required: true },
})
</script>

<template>
  <div class="family">
    <p class="side">{{ side }}</p>
    <h3>{{ person.family }}</h3>
    <a class="phone" :href="phoneLink(person.phone)">{{ person.phone }}</a>
  </div>
</template>

<style scoped>
.family {
  display: grid;
  justify-items: center;
  align-content: start;
}

.side {
  font: italic 400 15px/1.3 var(--serif);
  color: var(--champagne-text);
}

h3 {
  margin-bottom: 2px;
  font-size: 21px;
  line-height: 1.15;
  color: var(--ivory);
}

.phone {
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  color: inherit;
  font-size: 14px;
  text-decoration: none;
  white-space: nowrap;
}

.phone:hover {
  color: var(--champagne-text);
}
</style>
