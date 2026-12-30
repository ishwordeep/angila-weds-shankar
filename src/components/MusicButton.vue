<script setup>
import { useMusic } from '../composables/useMusic.js'

const { isPlaying, toggle } = useMusic()
</script>

<template>
  <!-- `click.stop` keeps a tap that mutes from also counting as the tap that starts the music. -->
  <button
    class="music"
    type="button"
    title="Music: “Canon in D for Two Harps” by Kevin MacLeod, CC BY 4.0"
    :aria-label="isPlaying ? 'Mute the music' : 'Play the music'"
    @click.stop="toggle"
    @touchend.stop
    @keydown.stop
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path class="speaker" d="M4 9.5V14.5H7.5L12 18.5V5.5L7.5 9.5Z" />
      <path v-if="isPlaying" d="M15 9.5Q17 12 15 14.5M17.5 7Q21.5 12 17.5 17" />
      <path v-else d="M15.5 9.5L20.5 14.5M20.5 9.5L15.5 14.5" />
    </svg>
  </button>
</template>

<style scoped>
.music {
  position: fixed;
  right: max(14px, env(safe-area-inset-right));
  bottom: max(14px, env(safe-area-inset-bottom));
  z-index: 50;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid var(--champagne);
  border-radius: 50%;
  background: rgba(74, 38, 32, 0.88);
  color: var(--champagne-text);
  cursor: pointer;
}

/* Small to look at, but still a full 44px to tap. */
.music::before {
  content: '';
  position: absolute;
  inset: -7px;
}

svg {
  width: 17px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.speaker {
  fill: currentColor;
}
</style>
