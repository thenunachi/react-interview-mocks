// Starter file: src/exercises/mock5/App.tsx (create it)
// The task:

import { useEffect, useState } from "react";

// Fetch users from https://jsonplaceholder.typicode.com/users and display them.

// Each user card should show: name and email.

// Add a search bar that filters users by name client-side as you type.
// When you click a user card, fetch their todos from https://jsonplaceholder.typicode.com/todos?userId={id} and display 
// them below the card. Clicking again collapses.
// Add a "Show incomplete only" checkbox that filters the displayed todos to only show ones where completed: false.
// Extract a UserCard component with typed props:
// UserCard receives: user, isExpanded, todos, showIncomplete, onToggle
// Todo fetching, expanded state, and showIncomplete state live in UserApp, not UserCard
// Requirements:

// No any types
// Search works while cards are expanded
// Todos only load when the card is first expanded (don't re-fetch on collapse/re-expand)
// key prop on all mapped elements

// 

export interface User {
    id: number;
    name: string;
    username: string;
    email: string;
}
export interface UserCardProps {
    user: User,
    isExpanded: boolean,
    todos: Todos[],
    showIncomplete: boolean,
    onToggle: () => void

}
export interface Todos {
    userId: number;
    id: number;
    title: string;
    completed: boolean
}

export default function UserApp() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [search, setSearch] = useState("")
    const [userDetails, setUserDetails] = useState<User[]>([]);
    const [list, setList] = useState<number[]>([]);
    const [todos, setTodos] = useState<Record<number, Todos[]>>({})
    const [comp, setComp] = useState(false)

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                setLoading(true)
                const res = await fetch(`https://jsonplaceholder.typicode.com/users`)
                const data = await res.json();
                setUserDetails(data)
            }
            catch (err) {
                setError((err as Error).message)
            }
            finally {
                setLoading(false)
            }
        }
        fetchDetails()
    }, [])

    const filtered = userDetails.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()))

    const handleToggle = async (id: number) => {

        if (!list.includes(id)) {
            setList(prev => [...prev, id])
            if (!todos[id]) {
                const res = await fetch(`https://jsonplaceholder.typicode.com/todos?userId=${id}`)
                const data = await res.json();
                setTodos(prev => ({ ...prev, [id]: data }))
            }

        }
        else {
            setList(prev => prev.filter(p => p !== id))
        }


    }


    if (loading) return <>Loading</>
    if (error) return <>error</>
    return (
        <>
            <input type="text" value={search} placeholder="search by name" onChange={(e) => setSearch(e.target.value)} />
            <input type="checkbox" checked={comp} onChange={(e) => setComp(e.target.checked)} />
            {filtered.map((u) => (
                <>
                    <UserCard
                        user={u}
                        isExpanded={list.includes(u.id)}
                        todos={todos[u.id] ?? []}
                        showIncomplete={comp}
                        onToggle={() => { handleToggle(u.id) }}
                    />
                </>
            ))}

        </>
    )

}
export function UserCard({ user, isExpanded, todos, showIncomplete, onToggle }: UserCardProps) {
    const displayed = showIncomplete ? todos.filter(p => !p.completed) : todos
    return (
        <>
            <div onClick={() => { onToggle() }}>
                <div >{user.name}-------{user.email}</div>

                {isExpanded && displayed.map((t) => (
                    <>{t.title}</>
                ))}

            </div>


        </>
    )
}