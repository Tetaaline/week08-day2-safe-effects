import { useEffect, useState } from "react"
import Card from "./Card.jsx"

function WindowWidth() {
  const [width, setWidth] = useState(() => window.innerWidth)

  useEffect(() => {
    // A named function, so removeEventListener gets the exact same one
    function handleResize() {
      setWidth(window.innerWidth)
    }

    console.log("WindowWidth: setup")
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      console.log("WindowWidth: cleanup")
    }
  }, [])

  return (
    <Card title="Window width">
      <p className="text-4xl font-bold tabular-nums">{width}px</p>
      <p className="text-sm text-gray-500">Resize the window to see it change.</p>
    </Card>
  )
}

export default WindowWidth
