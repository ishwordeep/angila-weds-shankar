<script setup>
const petalCount = innerWidth < 600 ? 9 : 14

const petals = Array.from({ length: petalCount }, () => ({
  left: `${Math.random() * 100}vw`,
  '--drift': `${(Math.random() - 0.5) * 160}px`,
  animationDuration: `${9 + Math.random() * 9}s`,
  animationDelay: `${-Math.random() * 16}s`,
}))
</script>

<template>
  <!-- Stays behind the content so petals never cover words. -->
  <div class="petals" aria-hidden="true">
    <i v-for="(style, index) in petals" :key="index" :style="style" />
  </div>
</template>

<style scoped>
.petals {
  position: fixed;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

i {
  position: absolute;
  top: -20px;
  width: 12px;
  height: 16px;
  border-radius: 70% 0;
  background: linear-gradient(135deg, #e9c9a6, var(--terracotta));
  opacity: 0.75;
  animation: fall linear infinite;
}

@keyframes fall {
  to {
    transform: translate3d(var(--drift), 110vh, 0) rotate(540deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .petals {
    display: none;
  }
}
</style>
