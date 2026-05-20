// Mock 9 — useEffect Dependency Array & Debounced Search

import { useEffect, useState } from "react";

// Build a live search that queries users by name.
// API: https://jsonplaceholder.typicode.com/users?name_like={query}
// (Note: this API doesn't truly filter, so filter client-side after fetching all users once)

// Requirements:
// - Fetch all users once on mount
// - As the user types in the search box, filter results — but only after they stop
//   typing for 500ms (debounce using setTimeout + cleanup)
// - Show a "Searching..." indicator while the debounce timer is pending
// - Display matching users (name + email)
// - No any types

// useEffect dependency array challenges to understand:
// 1. Why does [] mean "run once on mount"?
// 2. What happens if you put search in the dependency array without debounce?
// 3. What is the cleanup function (return () => ...) doing here and why is it needed?
// 4. What is a stale closure and when does it happen?

// Bonus:
// - Add a "Clear" button that resets the search
// - Show "No results found" when the filtered list is empty

export interface User {
    name: string;
    email: string
}
export default function SearchApp() {
    const [details, setDetails] = useState<User[]>([]);
    const [searching, setSearching] = useState(false);
    const [search, setSearch] = useState("")

    // runs once — fetch all users
    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/users`)
            .then(res => res.json())
            .then(data => setDetails(data))
    }, [])

    // runs on each search — debounced, just updates a display state
    useEffect(() => {
        setSearching(true)
        const timer = setTimeout(() => setSearching(false), 500)
        return () => clearTimeout(timer)
    }, [search])


    const filteredUsers = details.filter((data) => data.name.toLowerCase().includes(search.toLowerCase()))


    return (
        <>
            {searching && <span>Searching...!</span>}
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            {
                filteredUsers.map((user) => (
                    <>{user.name} {user.email}</>

                ))
            }
        </>
    )
}