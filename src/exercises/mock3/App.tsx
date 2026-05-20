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
export interface UserCardProps {
  user: User;
  isFavorited: boolean;
  onToggle: (id: number) => void

}

export default function UserApp() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userDetails, setUserDetatils] = useState<User[]>([]);
  const [inputText, setInputText] = useState("")
  const [list, setList] = useState<number[]>([]); // duplicated are being added chnage to set
  const [favorite, setFavorite] = useState(false)

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        setLoading(true)
        const res = await fetch(`https://jsonplaceholder.typicode.com/users`)
        const data = await res.json();
        setUserDetatils(data)
      }
      catch (err) {
        setError((err as Error).message)
      }
      finally {
        setLoading(false)
      }
    }
    fetchUserDetails();
  }, [])

  const filterUsers = userDetails.filter((user) => user.name.toLowerCase().includes(inputText.toLowerCase()))
  .filter((user)=>(favorite ? list.includes(user.id) : true))

  const handleToggle = (id: number) => {
    console.log(id)
    if(list.includes(id)){
      setList(list.filter(i=>i !== id))
      return
    }
    setList([...list, id])

  }
  console.log(list, "list")
  if (loading) return <p>Loading...!</p>
  if (error) return <p>{error}</p>
  return (
    <>
      <input type="text" value={inputText} placeholder="search by name" onChange={(e) => setInputText(e.target.value)} />
      <label>Show Favorite only</label>
      <input type="checkbox" checked={favorite} onChange={(e) => setFavorite(e.target.checked)} />
      {filterUsers.map((user) => (
        <>
          < UserCard
            user={user}
            onToggle={() => { handleToggle(user.id) }}
            isFavorited={list.includes(user.id)}
          />
        </>
      ))}
    </>
  )
}

export function UserCard({ user, onToggle, isFavorited }: UserCardProps) {
  return (
    <>

      <div>name:  {user.name}</div>
      <div>email:  {user.email}</div>
      <div>companyName: {user.company.name}</div>
      <button onClick={() => { onToggle(user.id) }}>{isFavorited ? "unfavorited" : " favorite"}</button>
    </>
  )
}