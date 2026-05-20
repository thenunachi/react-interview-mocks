// Mock 17 — Task Board
// Time: 40 minutes
// No Google. Think out loud.

import { useEffect, useState } from "react"

// API:
//   GET https://jsonplaceholder.typicode.com/todos → 200 tasks
//   Each task: { id, userId, title, completed }

// Tasks:
// ❌ 1. Extract a useTasks hook that fetches all todos and returns:
//       { tasks, loading, error }
//       Show "Loading..." while fetching. Show error message if fetch fails.
//
// ❌ 2. Display all tasks. Each task shows: title only.
//
// ❌ 3. Add a search bar — filters tasks by title as you type.
//
// ❌ 4. Add a "Completed only" checkbox — when checked, show only completed tasks.
//       Search and checkbox work together.
//
// ❌ 5. Click a task to expand it — shows: userId, id, and completed status 
// ("Done" / "Pending").
//       Clicking again collapses it. Only one task open at a time.
//       When search changes, collapse any open task.
//
// ❌ 6. Show a count below the search bar:
//       "Showing X of Y tasks"
//       X = filtered results, Y = total fetched.
//
// ❌ 7. Extract a TaskCard component with typed props:
//       TaskCard receives: task, isOpen, onToggle
//       All state lives in App.

// Requirements:
// - No `any` types
// - key prop on all mapped elements
// - loading and error states handled

export interface Task {
  id: number
  userId: number
  title: string
  completed: boolean
}

export interface TaskCardProps {
  task: Task
  isOpen: boolean
  onToggle: () => void
}

// Start here 👇
export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {

    const fetchTasks = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/todos`)
        const data = await res.json()
        setTasks(data)
      }
      catch (err) {
        setError((err as Error).message)
      }
      finally {
        setLoading(false)
      }
    }
    fetchTasks()
  }, [])
  return { tasks, loading, error }
}
export default function App() {
  const { tasks, loading: loadingTasks, error: errorTasks } = useTasks();
  const [search, setSearch] = useState("");
  const [checked, setChecked] = useState(false);
  const [openId, setOpenId] = useState<number | null>(null)

  useEffect(() => {
    setOpenId(null)
  }, [search])
  const filterByTitle = tasks.filter((t) => t.title.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => checked ? p.completed : true)

  const handleToggle = (id: number) => {
    if (openId === id) {
      setOpenId(null)
      return
    }
    setOpenId(id)
  }
  if (loadingTasks) return <p>Loading</p>
  if (errorTasks) return <p>{errorTasks}</p>

  return (
    <>
      <input type="text" placeholder="search by title" value={search} onChange={(e) => { setSearch(e.target.value) }} />
      <div>X= {filterByTitle.length}filteredResults</div>   <div>Y= {tasks.length}Total Fetched</div>
      <input type="checkbox" aria-label="completed only" checked={checked} onChange={(e) => { setChecked(e.target.checked) }} />
      {filterByTitle.map((t) => (
        <TaskCard key={t.id} task={t} isOpen={openId === t.id} onToggle={() => { handleToggle(t.id) }} />

      ))}
    </>
  )
}
export function TaskCard({ task, isOpen, onToggle }: TaskCardProps) {

  return (
    <>
      <p onClick={onToggle}>{task.title}</p>
      {isOpen && (
        <p>{task.userId}-----{task.completed} </p>
      )}
    </>
  )
}