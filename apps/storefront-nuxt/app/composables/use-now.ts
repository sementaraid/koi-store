const TICK = 1000

export const useNow = () => {
  const now = useState('now', () => Date.now())
  let timer: ReturnType<typeof setInterval> | undefined

  onMounted(() => {
    now.value = Date.now()
    timer = setInterval(() => {
      now.value = Date.now()
    }, TICK)
  })

  onBeforeUnmount(() => clearInterval(timer))

  return now
}
