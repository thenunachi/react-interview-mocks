// Exercise 2 — Typed Props + Component Architecture
//
// Right now everything is crammed into one component.
// Your job: extract a UserCard component and wire it up.
//
// TODO 1: Define a UserCardProps interface
//         It should accept: id (number), name (string), email (string), onSelect (a function that takes an id (number) and returns void)
//

// TODO 2: Build the UserCard component using those props
//         Render: name, email, and a button that says "Select"
//         Clicking the button should call onSelect with the user's id
//
// TODO 3: In UserListPage below, replace the <li> with <UserCard ... />
//         Pass the correct props

interface User {
  id: number;
  name: string;
  email: string;
}
interface UserCardProps {
  id: number,
  name: string,
  email: string,
  onSelect: (id: number) => void
}
const MOCK_USERS: User[] = [
  { id: 1, name: "Alice", email: "alice@example.com" },
  { id: 2, name: "Bob", email: "bob@example.com" },
  { id: 3, name: "Charlie", email: "charlie@example.com" },
];

// TODO 1: Define UserCardProps interface here

// TODO 2: Build UserCard component here
export function UserCard({ id, name, email, onSelect }: UserCardProps) {
  return (
    <>
      <div>{name}</div>
      <div>{email}</div>
      <button onClick={() => onSelect(id)}>select</button>
    </>
  )
}
export default function UserListPage() {
  function handleSelect(id: number) {
    alert(`Selected user ${id}`);
  }

  return (
    <ul>
      {MOCK_USERS.map((user) => (
        // TODO 3: Replace this <li> with <UserCard /> and pass the right props
        <UserCard
          key={user.id}
          id={user.id}
          name={user.name}
          email={user.email}
          onSelect={handleSelect}

        />
      ))}
    </ul>
  );
}
