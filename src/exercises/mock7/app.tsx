// Mock 7 — Posts with Author Names
// Fetch and display:

import { useEffect, useState } from "react";

// Posts from https://jsonplaceholder.typicode.com/posts
// Users from https://jsonplaceholder.typicode.com/users
// Each post card should show:

// Post title
// Author name (looked up from the users list using userId)


// Features:

// Search bar that filters posts by title as you type
// Click a post card to expand and show the post body. Click again to collapse.
// A dropdown to filter posts by author (show all authors in the dropdown, 
// selecting one filters the list)
// Component extraction:

// Extract a PostCard component
// PostCard receives: post, authorName, isExpanded, onToggle
// All state lives in PostsApp, not PostCard
// Requirements:

// No any types
// Both fetches happen in parallel (hint: Promise.all)
// Search and author filter work together (both active at same time)
// key prop on all mapped elements
// The new concept: You have two separate API responses (posts[] and users[]) and you need to connect 
// them. Think about how to look up a user's name from a userId efficiently before you start coding.

// Give it a go — share your code when ready.

export interface User {
    id: number;
    name: string;
    username: string
}
export interface PostProps {
    id: number;
    userId: number;
    title: string;
    body: string;
}
export interface PostCard {
    post: PostProps;
    authorName: string;
    isExpanded: boolean;
    onToggle: () => void
}

export default function PostApp() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null)
    const [search, setSearch] = useState("");
    const [details, setDetails] = useState<PostProps[]>([])
    const [expandedId, setExpandedId] = useState<number | null>(null);
    const [user, setUser] = useState<User[]>([])
    const [selectedAuthor, setSelectedAuthor] = useState<number | "all">("all");

    useEffect(() => {
        const fetchAllDetails = async () => {
            try {
                setLoading(true);
                const [postsRes, usersRes] = await Promise.all([
                    fetch(`https://jsonplaceholder.typicode.com/posts`),
                    fetch("https://jsonplaceholder.typicode.com/users")
                ])

                setDetails(await postsRes.json())
                setUser(await usersRes.json())
            }
            catch (err) {
                setError((err as Error).message)
            }
            finally {
                setLoading(false)
            }
        }
        fetchAllDetails()
    }, []);

    const filtered = details.filter((post) => post.title.toLowerCase().includes(search.toLowerCase()))
                     .filter((post)=>(selectedAuthor === "all" || post.userId ===selectedAuthor))
    const handleToggle = async (id: number) => {
        if (expandedId === id) {
            setExpandedId(null)
            return
        }
        setExpandedId(id)

    }

    if (loading) return <>Loading</>
    if (error) return <>{error}</>

    return (
        <>
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="search by title"
            />
            <select value={selectedAuthor} onChange={(e) =>
                setSelectedAuthor(e.target.value === "all" ? "all" : Number(e.target.value))}>

                <option value="all">All authors</option>
                {user.map((u) => (
                    <option key={u.id} value={u.id}>{u.name}</option>
                ))}

            </select>
            {filtered.map((data) => (

                <PostCardApp
                    post={data}
                    authorName={user.find(u => u.id === data.userId)?.name ?? "Unknown"}
                    isExpanded={data.id === expandedId}
                    onToggle={() => handleToggle(data.id)}

                />
            ))}
        </>
    )

}
export function PostCardApp({ post, authorName, isExpanded, onToggle }: PostCard) {
    console.log(post, "post")
    // if(post.userId === auth)
    return (
        <div onClick={onToggle}>
            <div>{post.title}</div>
            <div>{authorName}</div>
            {isExpanded && <div>{post.body}</div>}
        </div>
    )
}