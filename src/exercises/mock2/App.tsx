// Mock 2 — Starter App
// Read this file to understand what's already built. Then extend it.
// Mock 2 — 35 minutes
// Your starter app is at src/exercises/mock2/App.tsx.

import React, { useEffect, useState, type ReactEventHandler } from "react";

// The task:

// ❌Fetch posts from https://jsonplaceholder.typicode.com/posts and display title and body for each
// ✅ Show loading and error states
// ✅ Add a "Save" button on each post. Clicking it adds that post to a saved list
// Show the saved posts in a separate section below — title only
// ❌If a post is already saved, the button should say "Saved" and be disabled
// Requirements:

// Extract a PostCard component with typed props — it receives the post and an onSave callback
// Saved posts state lives in PostApp, not in PostCard
// All types must be correct
// Timer starts now. Show me when done.

export interface PostDet {
  id: number
  title: string;
  body: string
}

export interface PostCard {
  post: PostDet;
  onSave: (id: number) => void
  isSaved: boolean
}

export default function PostApp() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null);
  const [details, setDetails] = useState<PostDet[]>([]);
  const [savedList, setSavedList] = useState<number[]>([])

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts`)
        setDetails(await res.json())
      }
      catch (err) {
        setError((err as Error).message)
      }
      finally {
        setLoading(false)
      }
    }
    fetchDetails()
  }, []);

  const handleSave = (id: number) => {
    setSavedList([...savedList, id])
  }

  if (loading) return <>Loading</>
  if (error) return <>{error}</>
  return (
    <>
      {details.map((p) => (
        <PostCard
          post={p}
          onSave={() => { handleSave(p.id) }}
          isSaved={savedList.includes(p.id)}
        />
      ))}
      <h3>Saved Post</h3>
      <ul>
        {details.filter(p => savedList.includes(p.id)).map(p=>(
          <li>{p.title}</li>
        ))}
      </ul>

    </>
  )
}

export function PostCard({ post, onSave, isSaved }: PostCard) {
  return (
    <>
      <div>Post:{post.title} Body:{post.body}</div>
      <button disabled={isSaved} onClick={() => { onSave(post.id) }}>{isSaved ? "saved" : "save"}</button>
    </>
  )
}