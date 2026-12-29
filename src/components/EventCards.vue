<script setup>
import EventCard from './EventCard.vue'
import SectionHeading from './SectionHeading.vue'
import weddingArt from '../assets/art/wedding.svg?raw'
import receptionArt from '../assets/art/reception.svg?raw'

defineProps({ events: { type: Array, required: true } })

const artwork = { wedding: weddingArt, reception: receptionArt }
</script>

<template>
  <section class="section">
    <SectionHeading title="Two evenings" nepali-title="विवाह · स्वागत समारोह" />
    <div class="cards">
      <EventCard
        v-for="(event, index) in events"
        :key="event.id"
        :event="event"
        :artwork="artwork[event.id]"
        :swings-from="index % 2 ? 'left' : 'right'"
      />
    </div>
  </section>
</template>

<style scoped>
.cards {
  display: grid;
  gap: 44px;
  justify-content: center;
  grid-template-columns: minmax(0, 360px);
  margin-top: 40px;
}

@media (min-width: 820px) {
  .cards {
    grid-template-columns: repeat(2, 360px);
  }
}
</style>
