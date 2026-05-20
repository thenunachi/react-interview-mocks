// Mock 4 — Posts & Comments
// Mock 4 — 35 minutes
// Your starter app is at src/exercises/mock4/App.tsx.

// The task:
// Fetch posts from https://jsonplaceholder.typicode.com/posts and display them.
// Each post card should show: title and body.
//
// ❌ Add a search bar that filters posts by title client-side as you type.
// ❌ Add a "Sort" toggle button — clicking alternates between A→Z and Z→A by title.
// ❌ When you click a post card, fetch and display its comments from
//    https://jsonplaceholder.typicode.com/posts/{id}/comments below the card.
//    Clicking again collapses the comments.
// ❌ Extract a PostCard component with typed props.
//    - PostCard receives: post, isExpanded, comments, onToggle
//    - Comment fetching and expanded state live in PostApp, not in PostCard
//
// Requirements:
// - No `any` types
// - Search and sort work together
// - Comments only load when the card is first expanded (don't re-fetch on collapse/expand)
// - Timer starts now. Show me when done.

import { useState, useEffect } from "react";
export interface PostDet {
  id: number;
  name: string;
  title: string;
  body: string
}
export interface CommentDet {
  id: number;
  postId: number;
  name: string;
  email: string;
  body: string
}
export interface PostCardProps {
  post: PostDet;
  comment: CommentDet[];
  onSave: (id: number) => void;
  isExpanded: boolean;
}

export default function PostApp() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [details, setDetails] = useState<PostDet[]>([]);
  const [search, setSearch] = useState("");
  const [toggle, setToggle] = useState(false);
  const [list, setList] = useState<number[]>([])
  const [commentDetails, setCommentDetails] = useState<Record<number, CommentDet[]>>({})
  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts`)
        const data = await res.json();
        setDetails(data)
      }
      catch (err) {
        setError((err as Error).message)
      }
      finally {
        setLoading(false)
      }
    }
    fetchPost()
  }, [])

  const filteredPost = details.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => toggle ? b.title.localeCompare(a.title) : a.title.localeCompare(b.title))

  const handleToggle = () => {
   setToggle((prev)=>!prev)
  }

  const handleSave = (id: number) => {
    if (list.includes(id)) {
      setList(list.filter(p => p != id))
      return
    }
    setList(prev => [...prev, id])
    commentFetch(id)
  }
  const commentFetch = async (id: number) => {

    if (!commentDetails[id]) {
      const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
      const data = await res.json();
      setCommentDetails(prev => ({ ...prev, [id]: data }))

    }

  }

  if (loading) return <>Loading</>
  if (error) return <>{error}</>

  return (
    <>
      <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="search by title" />
      <button onClick={() => { handleToggle() }}>Sort by  {toggle ? "Z-A" : "A-Z"}</button>
      {filteredPost.map((p) => (
        <PostCard
          post={p}
          comment={commentDetails[p.id] ?? []}
          onSave={() => { handleSave(p.id) }}
          isExpanded={list.includes(p.id)}
        />

      ))}
    </>
  )
}

export function PostCard({ post, comment, onSave, isExpanded }: PostCardProps) {
  return (
    <>
      <div onClick={() => onSave(post.id)} >{post.title} ..........{post.body} </div>
      {isExpanded && (comment.map((c) => (
        <>
          <div >{c.name} ..........{c.body}......{c.email} </div>
        </>
      ))

      )}
    </>
  )
}