<script setup>
import { computed, nextTick, onMounted, ref } from 'vue'
import { wedding } from './config/wedding.js'
import { refreshScrollMotion } from './composables/useMotion.js'
import { useMusic } from './composables/useMusic.js'
import SvgSymbols from './components/SvgSymbols.vue'
import SealedEnvelope from './components/SealedEnvelope.vue'
import FallingPetals from './components/FallingPetals.vue'
import HeroPortrait from './components/HeroPortrait.vue'
import GreetingCard from './components/GreetingCard.vue'
import QuoteInterlude from './components/QuoteInterlude.vue'
import LoveStory from './components/LoveStory.vue'
import CountdownCard from './components/CountdownCard.vue'
import EventCards from './components/EventCards.vue'
import PhotoGallery from './components/PhotoGallery.vue'
import PersonalInvitation from './components/PersonalInvitation.vue'
import PalaceFinale from './components/PalaceFinale.vue'
import MusicButton from './components/MusicButton.vue'
import SiteFooter from './components/SiteFooter.vue'

const envelope = ref('sealed') // sealed → opening → open
const isStill = ref(false)
const content = ref(null)
const { play: startMusic } = useMusic()
const isOpen = computed(() => envelope.value === 'open')

// Called straight from the guest's tap, because browsers refuse sound that starts any later.
function beginOpening() {
  envelope.value = 'opening'
  startMusic()
}

async function revealInvitation() {
  envelope.value = 'open'
  document.body.classList.remove('is-sealed')
  await nextTick()
  content.value.focus({ preventScroll: true })
  refreshScrollMotion()
}

// Web fonts change text heights, which moves every scroll trigger below them.
onMounted(() => document.fonts.ready.then(refreshScrollMotion))
</script>

<template>
  <div :class="{ 'is-still': isStill }">
    <SvgSymbols />
    <SealedEnvelope v-if="!isOpen" @opening="beginOpening" @opened="revealInvitation" />
    <FallingPetals v-if="isOpen" />
    <MusicButton v-if="isOpen" />

    <main ref="content" tabindex="-1" :inert="!isOpen">
      <HeroPortrait :is-revealed="envelope !== 'sealed'" />
      <GreetingCard />
      <QuoteInterlude text="I have imagined every other life I could have had. You walk into all of them." has-silk />
      <LoveStory :moments="wedding.story" />
      <QuoteInterlude
        text="I have quarrelled with every clock I own. They offer me minutes, and I asked for a lifetime with you."
      />
      <CountdownCard :ceremony-at="wedding.ceremonyAt" />
      <EventCards :events="wedding.events" />
      <QuoteInterlude
        text="In time we will lose our glasses, our keys and most of our arguments. Never each other."
        has-silk
      />
      <PhotoGallery :photos="wedding.gallery" :is-still="isStill" />
      <PersonalInvitation />
      <PalaceFinale />
      <SiteFooter v-model:is-still="isStill" />
    </main>
  </div>
</template>
