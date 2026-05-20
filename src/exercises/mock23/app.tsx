// Mock 23 — Task List
// Time: 20 minutes
// No Google. Think out loud.

import { useState } from "react"

// You are given a list of tasks below.
// Build a simple task completion tracker.

// Tasks:
// ❌ 1. Define a Task type: { id: number, title: string, done: boolean }
//
// ❌ 2. Display all tasks. Each task shows:
//         - the title (with strikethrough style when done: style={{ textDecoration: "line-through" }})
//         - a "Mark Done" button when not done
//         - a "Undo" button when done
//
// ❌ 3. Show a count at the top: "X of Y tasks done"
//
// ❌ 4. Add a "Complete All" button at the top.
//         Only show it when at least one task is NOT done.
//         Clicking it sets all tasks to done: true.

const INITIAL_TASKS = [
  { id: 1, title: "Buy groceries", done: false },
  { id: 2, title: "Walk the dog", done: false },
  { id: 3, title: "Read a book", done: false },
  { id: 4, title: "Clean the house", done: false },
]

// Start here 👇
export default function TaskApp() {
  const [data, setData] = useState(INITIAL_TASKS);

  const handlemark = (id: number) => {
    setData(prev=>prev.map(t=>t.id === id ? ({...t,done:!t.done}):(t)))
   
  }
  return (
    <>
      {
        data.map((t) => (
          <p key={t.id}>
            <div>{t.title}</div>
            <button onClick={() => handlemark(t.id)}>{t.done ?  "Undo" :"Mark Done"}</button>
             
          </p>
        ))
      }
    </>
  )
}