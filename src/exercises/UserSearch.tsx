// Exercise 3 — useEffect with Dependencies
//
// This component has a search input. When the user types, it should
// fetch users filtered by name from the API.
//
// TODO 1: The useEffect currently runs only once (on mount).
//         Make it re-run whenever `query` changes.
//
// TODO 2: The fetch URL is hardcoded. Change it to filter by query:
//         https://jsonplaceholder.typicode.com/users?name_like=${query}
//
// TODO 3: Add a cleanup — if the user types fast, an old fetch
//         might return AFTER a newer one. Use a boolean `cancelled`
//         flag inside useEffect to prevent setting stale results.
//         (Hint: return a cleanup function from useEffect)

import { useState, useEffect } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function UserSearch() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  

  useEffect(() => {
    let cancel = false
    async function fetchUsers() {
      setLoading(true);
      const res = await fetch(`https://jsonplaceholder.typicode.com/users?name_like=${query}`); // TODO 2: use query
      const data = await res.json();
      if(!cancel){
      setUsers(data)
      setLoading(false)
    }
    }

    fetchUsers();
    return ()=>{
      cancel=true
    }
    
  }, [query]); // TODO 1: add query to dependency array

  return (
    <div>
      <input
        type="text"
        placeholder="Search by name..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {loading && <p>Loading...</p>}
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name} — {user.email}</li>
        ))}
      </ul>
    </div>
  );
}
