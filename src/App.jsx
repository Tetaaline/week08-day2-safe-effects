import { useState } from "react"
import TimerCounter from "./components/TimerCounter.jsx"
import WindowWidth from "./components/WindowWidth.jsx"
import UserSelector from "./components/UserSelector.jsx"

function App() {
  const [showWidgets, setShowWidgets] = useState(true)

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">Safe Effects Dashboard</h1>

      <button
        type="button"
        onClick={() => setShowWidgets((current) => !current)}
        className="rounded bg-blue-600 px-4 py-2 text-white"
      >
        {showWidgets ? "Hide timer and width" : "Show timer and width"}
      </button>

      {showWidgets && (
        <div className="grid gap-6 md:grid-cols-2">
          <TimerCounter />
          <WindowWidth />
        </div>
      )}

      <UserSelector />
    </main>
  )
}

export default App
