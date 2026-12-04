import { useEffect, useState } from 'react'

export default function useAppealSlaTimer(deadlineMs) {
  const [nowMs, setNowMs] = useState(() => Date.now())

  useEffect(() => {
    function updateClock() {
      setNowMs(Date.now())
    }

    const intervalId = window.setInterval(updateClock, 250)
    document.addEventListener('visibilitychange', updateClock)

    return () => {
      window.clearInterval(intervalId)
      document.removeEventListener('visibilitychange', updateClock)
    }
  }, [])

  return Math.max(0, deadlineMs - nowMs)
}
