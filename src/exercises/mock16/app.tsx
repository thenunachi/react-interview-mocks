// Mini Exercise — Custom Hook Drill
// Time: 15 minutes
// Focus: extracting fetch logic into a custom hook

// You are given a working App below that fetches users and displays them.
// It works — but all the fetch logic is sitting directly in App.

// Tasks:
// ❌ Extract a useUsers custom hook that returns: { users, loading, error }
//    Move all useState + useEffect fetch logic into it.
//    App should only call the hook and render.
//
// ❌ Add a useJobs custom hook that fetches:
//    https://jsonplaceholder.typicode.com/todos
//    Returns: { jobs, loading, error }
//    Display jobs (id + title) below the users list.

// Requirements:
// - No `any` types
// - key prop on all mapped elements
// - Both hooks follow the same pattern

import { useEffect, useState } from "react"

export interface User {
  id: number
  name: string
  email: string
}

export interface Job {
  id: number
  title: string
  completed: boolean
}

// Start here 👇
export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    setLoading(true)
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])


  return { users, loading, error }

}
export function useJobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    setLoading(true)
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then(res => res.json())
      .then(data => setJobs(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])


  return { jobs, loading, error }
}
export default function App() {
  const { users, loading: usersLoading, error: usersError } = useUsers()
  const { jobs, loading: jobsLoading, error: jobsError } = useJobs()

  if (usersLoading || jobsLoading) return <p>Loading</p>
  if (usersError || jobsError) return <p>{usersError ?? jobsError}</p>
  return (
    <>
      <h2>Users</h2>
      {users.map(u => (
        <p key={u.id}>{u.name} — {u.email}</p>
      ))}
      {jobs.map(j => (
        <p key={j.id}>{j.title} </p>
      ))}
    </>
  )
}
