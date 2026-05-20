// Mock 11 — useRef

// The task: Build a Stopwatch app

// Features:
// - Display elapsed time in seconds (e.g. "0s", "1s", "2s")
// - A Start/Stop toggle button
// - A Reset button that stops the timer and resets to 0
// - When Start is clicked, auto-focus a "Lap name" input field
// - A "Save Lap" button that saves the current time + lap name to a list below
// - Display all saved laps with: lap name, time saved

// Requirements:
// - Use useRef to store the interval ID (NOT useState — explain why below)
// - Use useRef to access the lap input DOM element (for auto-focus)
// - Use useState only for: elapsed time, running state, lap name, laps list
// - No any types
// - key prop on all mapped elements

// The new concept: useRef
// useRef has TWO uses:

// Use 1 — store a mutable value that does NOT trigger re-render
//   const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
//   intervalRef.current = setInterval(...)  → no re-render when this changes
//   Why not useState for the interval ID?
//   → setState causes a re-render. Storing an interval ID in state would
//     cause unnecessary re-renders every time you set/clear the timer.

// Use 2 — access a DOM element directly
//   const inputRef = useRef<HTMLInputElement>(null)
//   <input ref={inputRef} />
//   inputRef.current?.focus()  → programmatically focus the input
