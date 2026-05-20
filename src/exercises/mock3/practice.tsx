// Mock 3 — Starter App
// Read this file to understand what's already built. Then extend it.
// Mock 3 — 35 minutes
// Your starter app is at src/exercises/mock3/App.tsx.

// The task:
// Fetch users from https://jsonplaceholder.typicode.com/users and display them.
// Each user card should show: name, email, and company name (user.company.name).
//
// ❌ Add a search bar at the top. Filtering should happen client-side on "name" as the user types.
// ❌ Add a "Favorite" toggle button on each card. Clicking toggles that user as favorited.
//    - If favorited: button says "Unfavorite", card has a visual highlight (e.g. border or background)
//    - If not favorited: button says "Favorite"
// ❌ Add a "Show favorites only" checkbox. When checked, only favorited users are shown.
// ❌ Extract a UserCard component with typed props.
//    - UserCard receives: user, isFavorited, onToggle
//    - Favorites state lives in UserApp, not in UserCard
//
// Requirements:
// - All types must be correct (no `any`)
// - Search and favorites filter should work together (AND logic — both apply at once)
// - Timer starts now. Show me when done.

import { useState, useEffect } from "react";


export interface User {
    id: number;
    name: string;
    email: string;
    company: {
        name: string;
    };
}
export interface UserCard {
    user: User;
    isFavorited: boolean;
    onToggle: (id: number) => void
}
const UserApp = () => {
    const [userDetails, setUserDetatils] = useState<User[]>([])
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null)
    const [search, setSearch] = useState("")
    const [favSet, setFavSet] = useState<Set<number>>(new Set())
    const [isChecked, setIsChecked] = useState(false)

    useEffect(() => {
        const fetchUser = async () => {
            try {
                setLoading(true);
                const res = await fetch("https://jsonplaceholder.typicode.com/users")
                const data = await res.json()
                setUserDetatils(data)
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

    const filteredUsers = userDetails.filter((details) => 
        (details.name.toLowerCase().includes(search.toLowerCase()))).
    filter((user) => isChecked ? favSet.has(user.id) : true)
    const handleToggle = (id: number) => {
        setFavSet((prev) => {
            const next = new Set(prev)
            if (next.has(id)) {
                next.delete(id)
            }
            else {
                next.add(id)
            }
            return next
        }

        )
    }
    if (loading) return <>Loading</>
    if (error) return <>{error}</>
    return (
        <>
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <input
                type="checkbox"
                checked={isChecked}
                onChange={(e) => setIsChecked(e.target.checked)}
            />

            {filteredUsers.map((details) => (
                <UserCard
                    user={details}
                    isFavorited={favSet.has(details.id)}
                    onToggle={()=>handleToggle(details.id)}

                />
            ))}
        </>
    )
}


const UserCard = ({ user, isFavorited, onToggle }: UserCard) => {
    return (
        <>
            <h3>{user.name}</h3>
            <h3>{user.email}</h3>
            <h3>{user.company.name}</h3>
            <button onClick={()=>onToggle(user.id)}>
                {isFavorited ? "UnFavorite" : "Favorite"}
            </button>
        </>
    )
}

export default UserApp