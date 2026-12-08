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
