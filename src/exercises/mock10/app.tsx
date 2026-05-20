// Mock 10 — Custom Hook

import { useEffect, useState } from "react";

// The task:
// Refactor the fetch logic from previous mocks into a reusable custom hook.

// Build a custom hook called useFetch<T> that:
// - Accepts a URL string
// - Returns: { data, loading, error }
// - Handles loading and error states internally
// - Fetches on mount

// Then use it to build a ProductList that:
// - Fetches products from https://fakestoreapi.com/products
// - Displays: title, price, category
// - Has a search bar filtering by title
// - Has a dropdown to filter by category
// - Sorts products by price (asc/desc toggle button)

// Requirements:
// - useFetch must be generic: useFetch<T>(url: string)
// - No any types
// - No fetch logic inside the component — all in the hook
// - key prop on all mapped elements

// TypeScript hint:
// - Generic hook signature: function useFetch<T>(url: string): { data: T | null, loading: boolean, error: string | null }

// The new concept: Custom hooks are just functions that use React hooks inside.
// They let you extract and reuse stateful logic across components.
// The rule: custom hook names must start with "use"

export interface ProductDes {
    id: number
    title: string;
    price: number;
    category: string
}

// ── HOOK ── only fetch logic, nothing else
function useFetch<T>(url: string): { data: T | null, loading: boolean, error: string | null } {
    const [data, setData] = useState<T | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const go = async () => {
            setLoading(true)
            try {
                const res = await fetch(url)       // use url param, not hardcoded
                setData(await res.json())
            } catch (err) {
                setError((err as Error).message)
            } finally {
                setLoading(false)
            }
        }
        go()
    }, [url])                                      // dep is url, not search

    return { data, loading, error }                // return object, not JSX
}

// ── COMPONENT ── all UI state and JSX lives here
export default function ProductList() {
    const { data, loading, error } = useFetch<ProductDes[]>("https://fakestoreapi.com/products")

    const [search, setSearch] = useState("")
    const [selectedCategory, setSelectedCategory] = useState("all")
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc")

    const products = data ?? []
    const categories = [...new Set(products.map(p => p.category))]

    const filtered = products
        .filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
        .filter(p => selectedCategory === "all" || p.category === selectedCategory)

    const sorted = [...filtered].sort((a, b) =>
        sortOrder === "asc" ? a.price - b.price : b.price - a.price
    )

    if (loading) return <>Loading...</>
    if (error) return <>{error}</>

    return (
        <>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="search by title" />

            <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                <option value="all">All</option>
                {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                ))}
            </select>

            <button onClick={() => setSortOrder(o => o === "asc" ? "desc" : "asc")}>
                Sort by Price ({sortOrder})
            </button>

            {sorted.map(product => (
                <div key={product.id}>
                    {product.title} — ${product.price} — {product.category}
                </div>
            ))}
        </>
    )
}
