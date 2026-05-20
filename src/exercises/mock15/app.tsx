// Mock 15 — Posts & Comments
// Time: 40 minutes

import { useEffect, useState } from "react"

// API endpoints (JSONPlaceholder):
//   GET https://jsonplaceholder.typicode.com/posts           → 100 posts
//   GET https://jsonplaceholder.typicode.com/posts/{id}/comments → comments for a post

// Tasks:
// ❌ Fetch all posts on mount using a usePosts custom hook.
//    Show "Loading..." while fetching. Show an error message if fetch fails.
//    Each post shows: id, title, body.
//
// ❌ Click a post to lazily fetch its comments.
//    While comments load, show "Loading comments..." inside that post.
//    Comments show: name and body.
//
// ❌ Clicking an already-open post collapses it (toggle).
//    Only one post can be open at a time.
//
// ❌ Add a search bar that filters posts by title.
//    When search changes, collapse any open post.
//
// ❌ Extract a PostCard component with typed props:
//    PostCard receives: post, isOpen, comments, loadingComments, onToggle
//    All fetch and state logic stays in App.
//
// ❌ Extract a usePosts custom hook that returns: { posts, loading, error }

// Requirements:
// - No `any` types — use the interfaces below
// - key prop on all mapped elements
// - Loading and error states for both the posts list AND per-post comments
// - Search + open/collapse work together
// - usePosts hook stays in this file

export interface Post {
  id: number
  title: string
  body: string
  userId: number
}

export interface Comment {
  id: number
  postId: number
  name: string
  email: string
  body: string
}

export interface PostCardProps {
  post: Post
  isOpen: boolean
  comments: Comment[]
  loadingComments: boolean
  onToggle: () => void
}

// Start here 👇

export default function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [postDetails, setPostDetails] = useState<Post[]>([]);
  const [comments, setComments] = useState<Record<number, Comment[]>>({});
  const [search, setSearch] = useState("");
  const [loadingPostId, setLoadingPostId] = useState<number | null>(null)
  const [openPostId, setOpenPostId] = useState<number | null>(null)



  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts`);
        const data = await res.json();
        setPostDetails(data)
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

  const handleToggle = async (id: number) => {
    console.log(id)
    if (openPostId === id) {
      setOpenPostId(null)   // already open → collapse
    } else {
      setOpenPostId(id)     // new post → open it
    }

    if (!comments[id]) {
    setLoadingPostId(id)  
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
        const data = await res.json()
        setComments(prev => ({ ...prev, [id]: data }))
      } finally {
         setLoadingPostId(null)  // ← missing
      }
    }


  }

  const filteredPost = postDetails.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))

  if (loading) return <>Loading</>
  if (error) return <>{error}</>
  return (
    <>
      <input type="text" value={search} onChange={(e) => { setSearch(e.target.value) }} />
      {filteredPost.map((p) => (
        <PostCard
          post={p}
          isOpen={openPostId === p.id}
          comments={comments[p.id] ?? []}
          loadingComments={loadingPostId === p.id}
          onToggle={() => { handleToggle(p.id) }}
        />
      ))}
    </>
  )
}

export function PostCard({ post, isOpen, comments, loadingComments, onToggle }: PostCardProps) {
  return (
    <>
      <ul onClick={onToggle}>
        <li key={post.id}>{post.title}-------{post.body}</li>
        {loadingComments && <p>Loading comments...</p>}
        {isOpen && !loadingComments && comments.map((c) => (
          <li>{c.name}-----{c.body}</li>
        ))}
      </ul>
    </>
  )
}