import { useEffect, useState } from 'react'

export default function FocusTimer() {
  const [minutes, setMinutes] = useState(25)
  const [secondsLeft, setSecondsLeft] = useState(25 * 60)
  const [endTime, setEndTime] = useState(null) // null means the timer is not running

  useEffect(() => {
    if (endTime === null) return

    // Browsers slow down timers in hidden tabs. We do not count ticks,
    // we look at the clock, so the time is always right.
    const timer = setInterval(() => {
      const left = Math.max(0, Math.round((endTime - Date.now()) / 1000))
      setSecondsLeft(left)
      if (left === 0) setEndTime(null)
    }, 200)
    return () => clearInterval(timer)
  }, [endTime])

  function choose(newMinutes) {
    setMinutes(newMinutes)
    setSecondsLeft(newMinutes * 60)
    setEndTime(null)
  }

  function start() {
    const seconds = secondsLeft === 0 ? minutes * 60 : secondsLeft
    setSecondsLeft(seconds)
    setEndTime(Date.now() + seconds * 1000)
  }

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const ss = String(secondsLeft % 60).padStart(2, '0')

  return (
    <>
      <p className="big" role="timer">
        {mm}:{ss}
      </p>
      <div className="buttons">
        {endTime === null ? (
          <button onClick={start}>start</button>
        ) : (
          <button onClick={() => setEndTime(null)}>pause</button>
        )}
        <button onClick={() => choose(25)}>focus 25</button>
        <button onClick={() => choose(5)}>break 5</button>
      </div>
      <p aria-live="polite">
        {secondsLeft === 0 && (minutes === 25 ? 'done. take a break.' : 'break is over. back to work.')}
      </p>
    </>
  )
}
