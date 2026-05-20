// Mock 22 — Liked Posts
// Time: 20 minutes
// No Google. Think out loud.

import { useState } from "react"

// You are given a list of posts below.
// Build a simple liked posts feature.

// Tasks:
// ❌ 1. Define a Post type: { id: number, title: string, liked: boolean }
//
// ❌ 2. Display all posts. Each post shows:
//         - the title
//         - a "Like" button that toggles liked on/off
//         - show "❤️" next to the title when liked, nothing when not liked
//
// ❌ 3. Show a count at the top: "X posts liked"
//         When 0 posts are liked show: "No posts liked yet"
//
// ❌ 4. Add a "Unlike All" button at the top.
//         Only show it when at least one post is liked.
//         Clicking it sets all posts to liked: false.

const INITIAL_POSTS = [
  { id: 1, title: "How to learn React", liked: false },
  { id: 2, title: "TypeScript tips", liked: false },
  { id: 3, title: "CSS tricks", liked: false },
  { id: 4, title: "Node.js basics", liked: false },
]
export interface Post { id: number, title: string, liked: boolean }
// Start here 👇
export default function PostApp() {
  const [toggle, setToggle] = useState(false);
  const [data, setData] = useState<Post[]>(INITIAL_POSTS);

  const handleToggle = (id: number) => {
    setData(prev => prev.map(p => p.id === id ? { ...p, liked: !p.liked } : p))
  }

  const handleLike = () => {
    setData(prev => prev.map(p => ({ ...p, liked: false })))
  }
  const likedPost = data.filter(p => p.liked)
  return (
    <>
      <button onClick={() => handleLike()}>{likedPost.length > 0 ? <p>Unlike All</p> : ""}</button>
      <div>{likedPost.length > 0 && <button onClick={handleLike}>Unlike All</button>} </div>
      {data.map((p) => (
        <div key={p.id}>

          <p>{p.title}</p> <p>{p.liked ? "❤️" : ""}</p>
          <button onClick={() => handleToggle(p.id)}>{p.liked ? "Unlike" : "Like"}</button>
        </div>
      ))}
    </>
  )
}