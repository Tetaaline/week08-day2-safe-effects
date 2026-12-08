# Fix the leaky effects

## A. Timer keeps logging after unmount

**Broken:**

```jsx
useEffect(() => {
  setInterval(() => console.log("tick"), 1000)
}, [])
```

**The bug:** the interval is started but never stopped. When the component is removed, the timer keeps running and logging forever.

**Fixed:** save the interval id and clear it in the cleanup.

```jsx
useEffect(() => {
  const id = setInterval(() => console.log("tick"), 1000)
  return () => clearInterval(id)
}, [])
```

## B. Cleanup does not remove the listener

**Broken:**

```jsx
useEffect(() => {
  window.addEventListener("resize", () => console.log("width"))
  return () => window.removeEventListener("resize", () => console.log("width"))
}, [])
```

**The bug:** each arrow function is a new, different function. `removeEventListener` tries to remove a function that was never added, so the real listener stays attached.

**Fixed:** give the handler a name and pass that same function to add and remove.

```jsx
useEffect(() => {
  function handleResize() {
    console.log("width")
  }
  window.addEventListener("resize", handleResize)
  return () => window.removeEventListener("resize", handleResize)
}, [])
```

## C. Counter stuck at 1 (stale closure)

**Broken:**

```jsx
useEffect(() => {
  const id = setInterval(() => setCount(count + 1), 1000)
  return () => clearInterval(id)
}, [])
```

**The bug:** the Effect runs only once, so the interval always sees `count` from the first render, which is 0. Every tick sets the count to `0 + 1`, so it stays at 1.

**Fixed:** use the updater form, which always gets the newest value.

```jsx
useEffect(() => {
  const id = setInterval(() => setCount((c) => c + 1), 1000)
  return () => clearInterval(id)
}, [])
```

## D. Tab title never follows a changed product name

**Broken:**

```jsx
useEffect(() => {
  document.title = productName
}, [])
```

**The bug:** the empty array means "run once". When `productName` changes later, the Effect doesn't run again, so the title is stuck on the first name.

**Fixed:** list `productName` as a dependency.

```jsx
useEffect(() => {
  document.title = productName
}, [productName])
```

## E. Old request can update a new user view

**Broken:**

```jsx
useEffect(() => {
  fetch("/api/users/" + userId)
    .then((r) => r.json())
    .then((data) => setUser(data))
}, [userId])
```

**The bug:** if I switch from user 1 to user 2 quickly, both requests are still running. If user 1's answer arrives last, it overwrites the screen, and I see user 1 while user 2 is selected.

**Fixed:** cancel the old request in the cleanup with an `AbortController`, and ignore the abort error.

```jsx
useEffect(() => {
  const controller = new AbortController()

  fetch("/api/users/" + userId, { signal: controller.signal })
    .then((r) => r.json())
    .then((data) => setUser(data))
    .catch((error) => {
      if (error.name !== "AbortError") console.error(error)
    })

  return () => controller.abort()
}, [userId])
```

## F. A new options object causes needless restarts

**Broken:**

```jsx
const options = { roomId }
useEffect(() => {
  console.log("Connect with", options)
}, [options])
```

**The bug:** `options` is a brand-new object on every render. React compares dependencies with `Object.is`, so it looks "changed" every time and the Effect reruns after every render, even when `roomId` is the same.

**Fixed:** create the object inside the Effect and depend on the plain value `roomId`.

```jsx
useEffect(() => {
  const options = { roomId }
  console.log("Connect with", options)
}, [roomId])
```

## Round A — cleanup order when `roomId` changes

My prediction when `roomId` changes from `"general"` to `"music"`:

1. React re-renders with the new `roomId`.
2. The **old cleanup** runs first (disconnect from `"general"`).
3. Then the **new setup** runs (connect to `"music"`).

So the console shows the cleanup for the old room before the setup for the new room. When the component is removed, only the last cleanup runs.
