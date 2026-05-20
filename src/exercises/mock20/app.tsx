// Mock 20 — Notes App
// Time: 30 minutes
// No Google. Think out loud.

import { useState } from "react"

// Build a simple Notes app where the user can add and delete notes.

// Tasks:
// ❌ 1. Define a Note type: { id: number, text: string }
//
// ❌ 2. Create an App component with:
//         - a text input for the note
//         - an "Add" button
//         - a list of notes below
//
// ❌ 3. When "Add" is clicked:
//         - add the note to the list
//         - clear the input field
//         - do nothing if the input is empty or only whitespace
//
// ❌ 4. Each note in the list shows:
//         - the note text
//         - a "Delete" button that removes it from the list
//
// ❌ 5. Show a count above the list: "X notes"
//         When there are no notes show: "No notes yet."
//         (instead of "0 notes")
//
// ❌ 6. Disable the "Add" button when the input is empty or only whitespace.

// Requirements:
// - No `any` types
// - key prop on all mapped elements
// - Input must be a controlled component (value + onChange)

// Start here 👇
export interface Note {
    id: number;
    text: string;
}
export default function App() {
    const [notes, setNotes] = useState<Note[]>([]);
    const [inputText, setInputText] = useState("");

    const handleAdd = () => {
        if (inputText.trim().length > 0) {
            setNotes(prev => ([...prev, {id: Date.now(),text:inputText}]))
            setInputText("")
        }

    }
    const handleDelete = (id: number) => {
        setNotes(prev => prev.filter((p) => p.id != id))
    }
    return (
        <>
            <p>{notes.length > 0 ? (<p>{notes.length} notes</p>) : "No notes yet"}</p>
            <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
            />
           <button onClick={handleAdd} disabled={inputText.trim().length === 0}>Add</button>

            {notes.map((n) => (
                <div key={n.id}>{n.text}<button onClick={() => handleDelete(n.id)}>Delete</button></div>
            ))}
        </>
    )
}