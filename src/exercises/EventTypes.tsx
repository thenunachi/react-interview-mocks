// Exercise 5 — TypeScript Event Types
//
// TODO 1: Extract the onChange handler into a named function `handleChange`
//         Type the event parameter correctly — it's a change event on an input
//
// TODO 2: Extract the form onSubmit into a named function `handleSubmit`
//         Type the event parameter correctly — it's a form submit event
//         Don't forget to prevent the default form behaviour
//
// Hint: input change event  → React.ChangeEvent<HTMLInputElement>
//       form submit event   → React.FormEvent<HTMLFormElement>

import { useState } from "react";

export default function SearchForm() {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);

  const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
       setQuery(e.target.value)
  }
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(query);
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Type something..."
      />
      <button type="submit" >Search</button>
      {submitted && <p>You searched for: {submitted}</p>}
    </form>
  );
}
