// Mini Exercise — Toggle Drill
// Time: 15 minutes
// Focus: open/close state only. No fetch, no filter.

import { useState } from "react"

// You are given a hardcoded list of FAQs.
// Each FAQ has: id, question, answer.

// Tasks:
// ❌ Display all FAQs. Each item shows the question.
//
// ❌ Clicking a question expands it to show the answer.
//    Clicking again collapses it.
//    Only ONE question can be open at a time.
//
// ❌ Extract a FaqItem component with typed props:
//    FaqItem receives: faq, isOpen, onToggle
//    Toggle state lives in App, not FaqItem.

// Requirements:
// - No `any` types
// - key prop on all mapped elements

export interface Faq {
  id: number
  question: string
  answer: string
}

export interface FaqItemProps {
  faq: Faq
  isOpen: boolean
  onToggle: () => void
}

const faqs: Faq[] = [
  { id: 1, question: "What is React?", answer: "A JavaScript library for building user interfaces." },
  { id: 2, question: "What is useState?", answer: "A hook that lets you add state to functional components." },
  { id: 3, question: "What is useEffect?", answer: "A hook for running side effects after render." },
  { id: 4, question: "What is a prop?", answer: "Data passed from a parent component to a child component." },
  { id: 5, question: "What is TypeScript?", answer: "A typed superset of JavaScript that compiles to plain JS." },
]

// Start here 👇

export default function App() {
  
  const [openId, setOpenId] = useState<number | null>(null)
  
  const handleToggle = (id: number) => {

    if (openId === id) {
      setOpenId(null);
      return
    }
    setOpenId(id)
  }
  return (
    <>
      {faqs.map((f) => (
        <FaqItem
          faq={f}
          isOpen={openId === f.id}
          onToggle={() => { handleToggle(f.id) }}

        />
      ))}
    </>

  )
}
export function FaqItem({ faq, isOpen, onToggle }: FaqItemProps) {
  return (
    <>
      <p onClick={onToggle}>{faq.question}</p>
      {isOpen && (
        faq.answer
      )}
    </>
  )
}