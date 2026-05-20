// Mock 21 — Contact Form with Validation
// Time: 30 minutes
// No Google. Think out loud.

import React, { useState } from "react"

// Build a Contact Form with validation.

// The form has three fields:
//   - Name      (required, min 2 characters)
//   - Email     (required, must contain "@")
//   - Message   (required, min 10 characters)

// Tasks:
// ❌ 1. Define a FormData type: { name: string, email: string, message: string }
//       Define a FormErrors type: { name?: string, email?: string, message?: string }
//       (all fields optional because errors may or may not exist)
//
// ❌ 2. Create a controlled form with all 3 fields.
//       Each field has a label, an input (or textarea for message), and shows its error below it.
//
// ❌ 3. Write a validate(data: FormData): FormErrors function.
//       Rules:
//         - name: required, min 2 chars → error: "Name must be at least 2 characters"
//         - email: required, must contain "@" → error: "Enter a valid email"
//         - message: required, min 10 chars → error: "Message must be at least 10 characters"
//       Return an object with only the fields that have errors.
//
// ❌ 4. On submit:
//         - run validate()
//         - if errors exist, show them and do NOT submit
//         - if no errors, show a success message: "Message sent!" and reset the form
//
// ❌ 5. Disable the Submit button while the form has any validation errors.
//       (Hint: run validate on the current form data and check if the result has any keys)

// Requirements:
// - No `any` types
// - Each error shows directly below its field
// - Form resets after successful submit

// Start here 👇
export interface FormData {
    name: string;
    email: string;
    message: string
}
export interface FormError {
    name?: string, email?: string, message?: string
}
export default function ControlledForm() {
    const [form, setForm] = useState<FormData>({ name: "", email: "", message: "" });
    const [errors, setErrors] = useState<FormError>({});
    const [submitted, setSubmitted] = useState(false)
    
    function validate(data: FormData): FormError {
        const errors: FormError = {}
        if (data.name.trim().length < 2) errors.name = "Name must be at least 2 characters"
        if (!data.email.includes("@")) errors.email = "Enter a valid email"
        if (data.message.trim().length < 10) errors.message = "Message must be at least 10 characters"
        return errors
    }
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const result = validate(form)
        if (Object.keys(result).length > 0) {
            setErrors(result)
            return;
        }
        setErrors({})
        setForm({ name: "", email: "", message: "" })
        setSubmitted(true)
    }
    return (
        <>
            {submitted ? (<p>Message Sent!</p>) : false}
            <form onSubmit={(e) => handleSubmit(e)}>
                <label>Name</label>
                <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
                />
                <p>{errors.name && (<p>"Name must be at least 2 characters"</p>)}</p>
                <label>Email</label>
                <input
                    type="text"
                    value={form.email}
                    onChange={(e) => setForm(prev => ({ ...prev, email: e.target.value }))}
                />
                <p>{errors.email && (<p> "Enter a valid email"</p>)}</p>
                <label>Message</label>
                <input
                    type="text"
                    value={form.message}
                    onChange={(e) => setForm(prev => ({ ...prev, message: e.target.value }))}
                />
                <p>{errors.message && (<p>"Message must be at least 10 characters"</p>)}</p>
                <button disabled={Object.keys(validate(form)).length > 0}>Submit</button>
            </form>
        </>
    )
}