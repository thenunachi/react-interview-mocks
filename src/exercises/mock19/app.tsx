// Mock 19 — User Directory
// Time: 35 minutes
// No Google. Think out loud.

import { useState, useEffect } from "react"

// You are building a User Directory app.
// Data comes from this free API (no auth needed):
//   GET https://jsonplaceholder.typicode.com/users
//
// Each user looks like:
//   {
//     id: number
//     name: string
//     email: string
//     phone: string
//     company: { name: string }
//   }

// Tasks:
// ❌ 1. Define a User type that matches the API response above.
//
// ❌ 2. Fetch the users from the API using useEffect + fetch.
//       Show "Loading..." while the data is loading.
//       Show "Something went wrong." if the fetch fails.
//
// ❌ 3. Display the list of users. Each user card shows:
//         - name (bold)
//         - email
//         - phone
//         - company name
//
// ❌ 4. Add a search input at the top.
//       Filter the displayed users by name as the user types.
//       Search should be case-insensitive.
//
// ❌ 5. Show a count above the list: "Showing X of 10 users"
//       X updates as the user types in the search box.
//
// ❌ 6. Add a "Clear" button next to the search input.
//       Only show it when the search input is not empty.
//       Clicking it resets the search.

// Requirements:
// - No `any` types
// - key prop on all mapped elements
// - loading and error states must be handled

// Start here 👇
export interface User {
    id: number
    name: string
    email: string
    phone: string
    company: { name: string }
}
export default function UserApp() {
    const [users, setUsers] = useState<User[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null);
    const [input, setInput] = useState("")

    useEffect(() => {
        const fetchUser = async () => {
            setLoading(true)
            try {
                const res = await fetch(`https://jsonplaceholder.typicode.com/users`)
                const data = await res.json();
                setUsers(data)
            }
            catch (err) {
                setError((err as Error).message)
            }
            finally {
                setLoading(false)
            }
        }
        fetchUser()
    }, [])

    const displayedUsers = users.filter((u) => (u.name.toLowerCase().includes(input.toLowerCase())))

    const handleClearSearch = () => {
        setInput("")
    }
    if (loading) return <p>Loading...</p>
    if (error) return <p>Something went wrong</p>

    return (
        <>
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}

            />
            {input.length > 0 && (<span onClick={() => handleClearSearch()}>Clear</span>)}
            <div>Showing {displayedUsers.length} of 10 users</div>
            {displayedUsers.map((u) => (
                <div key={u.id}>

                    <div ><strong>{u.name}</strong></div>
                    <div>{u.email}</div>
                    <div>{u.phone}</div>
                    <div>{u.company.name}</div>

                </div>
            ))}
        </>
    )
}