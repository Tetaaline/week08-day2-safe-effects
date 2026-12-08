import { useEffect, useState } from "react"
import Card from "./Card.jsx"

function TimerCounter() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    console.log("TimerCounter: setup")
    // The updater always gets the newest count, so it keeps going past 1
    const intervalId = setInterval(() => setCount((c) => c + 1), 1000)

    return () => {
      clearInterval(intervalId)
      console.log("TimerCounter: cleanup")
    }
  }, [])

  return (
    <Card title="One-second counter">
      <p className="text-4xl font-bold tabular-nums">{count}</p>
    </Card>
  )
}

export default TimerCounter
