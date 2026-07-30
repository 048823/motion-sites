import { useEffect, useState } from 'react'

const TARGET = 28
const COUNT_UP_STEPS = 40
const COUNT_UP_DURATION = 1800
const INCREMENT_INTERVAL = 6000

export default function useBiologicalAge() {
  const [age, setAge] = useState(0)

  useEffect(() => {
    let step = 0
    const stepDuration = COUNT_UP_DURATION / COUNT_UP_STEPS

    const countUp = setInterval(() => {
      step += 1
      setAge(Math.round((TARGET / COUNT_UP_STEPS) * step))

      if (step >= COUNT_UP_STEPS) {
        clearInterval(countUp)
      }
    }, stepDuration)

    return () => clearInterval(countUp)
  }, [])

  useEffect(() => {
    const increment = setInterval(() => {
      setAge((prev) => (prev >= TARGET ? prev + 1 : prev))
    }, INCREMENT_INTERVAL)

    return () => clearInterval(increment)
  }, [])

  return age
}
