// Mock 12 — Group By
// Time: 30 minutes

import { useState } from "react";

// You are given a list of employees (hardcoded, no fetch needed).
// Each employee has: id, name, department, and salary.

// Tasks:
// ❌ Display employees grouped by department.
//    Each group should show the department name as a heading,
//    followed by the employees in that department (name + salary).
//
// ❌ Add a search bar that filters employees by name across all groups.
//    Groups with no matching employees should be hidden.
//
// ❌ Add a "Sort salary" toggle button that sorts employees within
//    each group by salary — alternates between low→high and high→low.
//
// ❌ Show the average salary for each department group.
//
// ❌ Extract an EmployeeGroup component with typed props:
//    - EmployeeGroup receives: department, employees, sortAsc
//    - Grouping, filtering, and sort state live in App, not EmployeeGroup

// Requirements:
// - No `any` types
// - Search and sort work together
// - key prop on all mapped elements
// - Average salary should update as search filters employees

const employees = [
  { id: 1, name: "Alice", department: "Engineering", salary: 95000 },
  { id: 2, name: "Bob", department: "Design", salary: 72000 },
  { id: 3, name: "Carol", department: "Engineering", salary: 105000 },
  { id: 4, name: "Dave", department: "HR", salary: 60000 },
  { id: 5, name: "Eve", department: "Design", salary: 80000 },
  { id: 6, name: "Frank", department: "Engineering", salary: 88000 },
  { id: 7, name: "Grace", department: "HR", salary: 65000 },
  { id: 8, name: "Heidi", department: "Design", salary: 76000 },
  { id: 9, name: "Ivan", department: "Engineering", salary: 112000 },
  { id: 10, name: "Judy", department: "HR", salary: 58000 },
];

// Start here 👇
export interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
}
export interface EmployeeGroupProps {
  department: string;
  employees: Employee[];
  sortAsc: boolean;

}
export default function App() {
  const [inputSearch, setInputSearch] = useState("");
  const [sorting, setSorting] = useState<"lowToHigh" | "highToLow">("lowToHigh")

  const filtered = employees.filter((employee) => employee.name.toLowerCase().includes(inputSearch.toLowerCase()))
    .sort((a, b) => sorting === "lowToHigh" ? a.salary - b.salary : b.salary - a.salary)

  const grouped = filtered.reduce<Record<string, Employee[]>>((acc, e) => {
    acc[e.department] = [...(acc[e.department] ?? []), e]
    return acc
  }, {})
  return (<>
    <input type="text" value={inputSearch} placeholder="search by name" onChange={(e) => { setInputSearch(e.target.value) }} />
    <button onClick={() => setSorting(prev => prev === "lowToHigh" ? "highToLow" : "lowToHigh")}>
      Sort: {sorting === "lowToHigh" ? "Low→High" : "High→Low"}
    </button>
    {Object.entries(grouped).map(([department, employees]) => (
      <EmployeeGroup
        department={department}
        employees={employees}
        sortAsc={sorting === "lowToHigh"}

      />
    ))}

  </>)
}
export function EmployeeGroup({ department, employees, sortAsc }: EmployeeGroupProps) {
  const avg = employees.reduce((sum, e) => sum + e.salary, 0) / employees.length

  return (
    <>
      <h3 >{department}</h3>
 <p>Avg salary: {avg.toFixed(0)}</p>
      {employees.map((e) => (
        <div key={e.id}>{e.name} — {e.salary}</div>
       

      ))}
    </>
  )
}