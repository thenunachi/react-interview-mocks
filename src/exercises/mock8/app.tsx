// Mock 8 — Form with Validation

import { useState } from "react";

// Build a user registration form with the following fields:
// - Name (required, min 2 characters)
// - Email (required, must be valid email format)
// - Password (required, min 6 characters)

// Requirements:
// - Show inline error messages per field on submit if validation fails
// - Do not show errors before the user tries to submit
// - On successful submission, clear the form and show a success message
// - No form libraries — pure React state only
// - No any types
// - All form state in one object (hint: useState with an object)

// TypeScript hints:
// - Input onChange: React.ChangeEvent<HTMLInputElement>
// - Form onSubmit: React.FormEvent<HTMLFormElement>

// Bonus:
// - Clear the success message if the user starts typing again

export interface FormErrors {
    name?: string;
    email?: string;
    password?: string
}

export default function UserApp() {
    const [error, setError] = useState<FormErrors>({});
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [successful, setSussessfull] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        const newError: FormErrors = {}
        if (name.length < 2) newError.name = "Min 2 Character required"
        if (!email.includes("@")) newError.email = "Invalid email"
        if (password.length < 6) newError.password = "Min 6 Character required"

        if (Object.keys(newError).length > 0) {
            setError(newError)
            return
        }
        setError({})
        setEmail("")
        setName("")
        setPassword("")
        setSussessfull(true)

    }

    return (
        <>
        {successful && <span style={{color:"green"}}>Registered Sussessfully</span>}
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name"
                />
                {error.name && <span style={{color:"red"}}>{error.name}</span>}
                <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email"
                />
                 {error.email && <span style={{color:"red"}}>{error.email}</span>}
                <input
                    type="text"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="password"
                />
                 {error.password && <span style={{color:"red"}}>{error.password}</span>}
                <button>Submit</button>
            </form>
        </>
    )
}