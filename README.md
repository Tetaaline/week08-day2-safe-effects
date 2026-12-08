# Fix the leaky effects — Safe Effects Dashboard

Class session: Week 8, Day 2 (Tuesday): useEffect Cleanup & Dependency Arrays

## What it does

- **Part 1:** [FIXES.md](FIXES.md) shows six broken Effects (A–F), explains each bug in plain words, and gives the fixed code. It ends with a "Round A" prediction of the cleanup order.
- **Part 2 — Safe Effects Dashboard:**
  - A **Show/Hide** button that mounts and unmounts the counter and the width display.
  - `TimerCounter`: counts up every second with `setInterval` and `setCount((c) => c + 1)`, and stops with `clearInterval` when hidden.
  - `WindowWidth`: shows the window width with a named `handleResize` that is removed in the cleanup, so it only updates while visible.
  - `UserSelector`: buttons for users 1–5 that fetch from JSONPlaceholder with an `AbortController`. It shows Loading, Error and Success states.
  - Every Effect logs "setup" and "cleanup" in the console, and has an honest dependency array (`[]` for the timer and resize listener, `[userId]` for the fetch).

## How StrictMode helps check the cleanup

`main.jsx` wraps the app in `<StrictMode>`. In development, React mounts each component, unmounts it, and mounts it again straight away, so every Effect runs **setup → cleanup → setup**. In the console I see "TimerCounter: setup", "TimerCounter: cleanup", "TimerCounter: setup". If my cleanup were missing or wrong, I would see two timers counting twice as fast, or two resize listeners. Because the cleanup is correct, the counter goes up by exactly 1 each second. This only happens in development.

## How the old request is handled when switching users quickly

Each time `userId` changes, the Effect's cleanup runs first and calls `controller.abort()` on the previous request. That request then fails with an `AbortError`, which I catch and ignore. The console shows "ignored the old request for user X", and it never calls `setUser`. Only the newest request can update the screen, so I never see user 1's details while user 2 is selected.

To see it: in DevTools → Network, set throttling to **3G**, then click User 1, 2, 3 quickly. The older requests show as "(canceled)".

## How to run

```bash
npm install
npm run dev
```

Open the browser console to watch the setup and cleanup messages.

## Author

Teta Aline
