import { useState, useEffect } from "react";

// TODO 1: Define a User interface here
// Each user has: id (number), name (string), email (string)
interface User {
    id: number,
    name : string,
    email : string
  }
export default function UserList() {
  
  // TODO 2: Type these useState hooks using your User interface
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    // TODO 3: Fetch from https://jsonplaceholder.typicode.com/users
    // - Set loading to true before the fetch
    // - Set the users state with the response
    // - Catch any errors and set the error state
    // - Set loading to false when done (success or failure)
    setLoading(true);
    await fetch(`https://jsonplaceholder.typicode.com/users`).then((res)=>res.json()).then((data)=>setUsers(data)).catch((err)=>setError(err.message))
    setLoading(false)

  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {users.map((user) => (
        // TODO 4: Replace 0 and "..." with the correct key and content (name + email)
        <li key={user.id}>{user.name} {user.email}</li>
      ))}
    </ul>
  );
}
