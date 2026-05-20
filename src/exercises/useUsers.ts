// Exercise 4 — Custom Hook
//
// The fetch logic is repeated across UserList and UserSearch.
// Your job: extract it into a reusable custom hook.
//
// TODO 1: Create a hook called `useUsers`
//         - It takes one parameter: `query` (string)
//         - Inside, move the fetch + cancelled flag logic here
//         - Return an object: { users, loading, error }
//
// TODO 2: The return type — define an interface for what the hook returns
//         Call it `UseUsersResult`
//
// Rules for custom hooks:
//   - File name starts with "use" (already done)
//   - Function name starts with "use"
//   - It can use useState, useEffect — just like a component

import { useState, useEffect } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

// TODO 2: Define UseUsersResult interface here
interface UseUsersResult {
  users: User[];
  loading: boolean;
  error: string | null
}
// TODO 1: Write the useUsers hook here
export function useUsers(query: string): UseUsersResult {

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancel = false
    async function fetchUsers() {
      setLoading(true);
      const res = await fetch(`https://jsonplaceholder.typicode.com/users?name_like=${query}`); // TODO 2: use query
      const data = await res.json();
      if (!cancel) {
        setUsers(data)
        setLoading(false)
      }
    }

    fetchUsers();
    return () => {
      cancel = true
    }

  }, [query]); // TODO 1: add query to dependency array
  return { users, loading, error }

}
