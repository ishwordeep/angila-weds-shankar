<template>
  <!-- A seal always means "press me": the pulse is the hint. -->
  <span class="wax-seal"><slot /></span>
</template>

<style scoped>
.wax-seal {
  position: relative;
  display: grid;
  place-items: center;
  width: var(--seal-size, 104px);
  height: var(--seal-size, 104px);
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #f0dabf, #b98e68 72%);
  box-shadow:
    inset 0 0 0 calc(var(--seal-size, 104px) * 0.07) rgba(142, 106, 78, 0.28),
    0 calc(var(--seal-size, 104px) * 0.05) 0 #8e6a4e,
    0 14px 28px rgba(0, 0, 0, 0.32);
  color: var(--brown);
}

.wax-seal::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--champagne);
  border-radius: 50%;
  animation: pulse 2.8s ease-out infinite;
}

@keyframes pulse {
  from {
    opacity: 0.9;
  }
  to {
    transform: scale(1.5);
    opacity: 0;
  }
}
</style>
