// Mock 5 — Todos: Custom Hook + Form + Optimistic Update
// Mock 5 — 40 minutes
// Your starter app is at src/exercises/mock5/App.tsx.

// The task:
// Fetch todos from https://jsonplaceholder.typicode.com/todos and display them.
// Each todo card should show: title and a checkbox reflecting its completed status.
//
// ❌ Extract all data-fetching and state into a custom hook called useTodos.
//    - useTodos returns: todos, loading, error, addTodo, toggleTodo
//    - TodoApp only handles UI — no fetch calls inside the component
//
// ❌ Add a form at the top with a text input and a "Add" button.
//    - On submit, POST to https://jsonplaceholder.typicode.com/todos with:
//      { title, completed: false, userId: 1 }
//    - Add the new todo to the list optimistically (don't wait for the server response to update UI)
//    - Clear the input after submit
//    - Disable the button if the input is empty
//
// ❌ Clicking a todo's checkbox toggles its completed state locally (no API call needed).
//
// ❌ Add three filter tabs: "All" | "Active" | "Completed"
//    - "Active" shows only incomplete todos
//    - "Completed" shows only completed todos
//    - Filter applies on top of the current list (including newly added todos)
//
// ❌ Extract a TodoItem component with typed props.
//    - TodoItem receives: todo, onToggle
//    - No state inside TodoItem
//
// Requirements:
// - No `any` types
// - useTodos is the single source of truth — TodoApp never calls fetch directly
// - Optimistic add must assign a temporary id (e.g. Date.now()) until the server responds
// - Timer starts now. Show me when done.

// add your imports here

export interface Todo {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}

export interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
}

export type FilterTab = "All" | "Active" | "Completed";
