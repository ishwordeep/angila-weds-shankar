<script setup>
import { wedding } from '../config/wedding.js'
import { phoneLink } from '../utils/links.js'

defineProps({ person: { type: Object, required: true } })
</script>

<template>
  <p class="contact">
    <span>The {{ person.family }} family</span>
    <span v-if="wedding.isDraft">{{ person.phone }}</span>
    <a v-else :href="phoneLink(person.phone)">{{ person.phone }}</a>
  </p>
</template>

<style scoped>
.contact {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  column-gap: 12px;
}

a {
  display: inline-block;
  padding: 10px 0;
  color: inherit;
  text-underline-offset: 4px;
}

a,
span {
  white-space: nowrap;
}
</style>
