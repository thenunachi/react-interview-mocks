// Mock 24 — Expandable FAQ
// Time: 20 minutes
// No Google. Think out loud.

import { useState } from "react"

// Build an FAQ page where each question can be opened and closed.
// Only ONE question can be open at a time.
// Clicking an open question closes it.

// Tasks:
// ❌ 1. Define a FAQ type: { id: number, question: string, answer: string }
//
// ❌ 2. Display all FAQs. Each FAQ shows:
//         - the question (always visible)
//         - the answer (only visible when that FAQ is open)
//         - a "▼" button when closed, "▲" when open
//
// ❌ 3. Clicking a question opens it and closes any previously open one.
//         Clicking an already open question closes it.
//         Hint: store the openId (number | null) in state — not a boolean per item.
//
// ❌ 4. Show a label above the list:
//         "1 of 4 open" when one is open
//         "All closed" when none is open

const FAQS = [
  { id: 1, question: "What is React?", answer: "A JavaScript library for building UIs." },
  { id: 2, question: "What is TypeScript?", answer: "A typed superset of JavaScript." },
  { id: 3, question: "What is a hook?", answer: "A function that lets you use React features in function components." },
  { id: 4, question: "What is useState?", answer: "A hook that adds state to a function component." },
]

// Start here 👇
export default function FAQ() {
  const [data, setData] = useState(FAQS)
  const [openId, setOpenId] = useState<number | null>(null)
  
  const handleOpen = (id: number) => {
    if (openId === id) {
      setOpenId(null)
      return;
    }
    setOpenId(id)
    
  }
  return (
    <>
      <label>{openId != null ? "1 of 4 open" : "All closed"}</label>
      {data.map((q) => (
        <div key={q.id}>
          <p onClick={() => handleOpen(q.id)}>{q.question}</p>
          <p> {openId === q.id && (q.answer)
          }</p>
          <button>{openId === q.id ? <p>▲</p> : <p>▼</p>}</button>
        </div>
      ))}
    </>
  )
}