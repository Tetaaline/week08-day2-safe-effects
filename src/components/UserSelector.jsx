import { useEffect, useState } from "react"
import Card from "./Card.jsx"

const userIds = [1, 2, 3, 4, 5]

function UserSelector() {
  const [userId, setUserId] = useState(1)
  const [user, setUser] = useState(null)
  const [status, setStatus] = useState("loading")
  const [errorMessage, setErrorMessage] = useState("")

  useEffect(() => {
    const controller = new AbortController()
    console.log(`UserSelector: setup for user ${userId}`)

    async function loadUser() {
      setStatus("loading")
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        setUser(await response.json())
        setStatus("success")
      } catch (error) {
        // We cancelled this request on purpose, so it is not a real error
        if (error.name === "AbortError") {
          console.log(`UserSelector: ignored the old request for user ${userId}`)
          return
        }
        setErrorMessage(error.message)
        setStatus("error")
      }
    }

    loadUser()

    return () => {
      controller.abort()
      console.log(`UserSelector: cleanup for user ${userId}`)
    }
  }, [userId])

  return (
    <Card title="User selector">
      <div className="mb-4 flex flex-wrap gap-2">
        {userIds.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setUserId(id)}
            aria-pressed={userId === id}
            className={`rounded px-3 py-1 ${userId === id ? "bg-blue-600 text-white" : "bg-gray-200"}`}
          >
            User {id}
          </button>
        ))}
      </div>

      {status === "loading" && <p className="text-gray-500">Loading user {userId}...</p>}
      {status === "error" && (
        <p role="alert" className="text-red-600">
          Could not load the user. {errorMessage}
        </p>
      )}
      {status === "success" && (
        <div>
          <p className="text-xl font-semibold">{user.name}</p>
          <p className="text-sm text-gray-600">{user.email}</p>
          <p className="text-sm text-gray-600">{user.address.city}</p>
        </div>
      )}
    </Card>
  )
}

export default UserSelector
