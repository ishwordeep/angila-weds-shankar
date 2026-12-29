import { computed, onMounted, onUnmounted, ref } from 'vue'

const SECOND = 1000
const MINUTE = 60 * SECOND
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

const twoDigits = (value) => String(value).padStart(2, '0')

export function useCountdown(targetIso) {
  const target = new Date(targetIso).getTime()
  const remaining = ref(0)
  let timer

  const update = () => (remaining.value = Math.max(0, target - Date.now()))
  update()

  onMounted(() => (timer = setInterval(update, SECOND)))
  onUnmounted(() => clearInterval(timer))

  const isOver = computed(() => remaining.value === 0)
  const units = computed(() => [
    { label: 'days', value: String(Math.floor(remaining.value / DAY)) },
    { label: 'hours', value: twoDigits(Math.floor((remaining.value % DAY) / HOUR)) },
    { label: 'min', value: twoDigits(Math.floor((remaining.value % HOUR) / MINUTE)) },
    { label: 'sec', value: twoDigits(Math.floor((remaining.value % MINUTE) / SECOND)) },
  ])

  return { units, isOver }
}
