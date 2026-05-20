// Mock 13 — Pagination
// Time: 35 minutes

// Fetch posts from https://jsonplaceholder.typicode.com/posts and display them with pagination.

// Tasks:
// ❌ Fetch all posts on mount and display them paginated — 5 posts per page.
//    Each post shows: title and body.
//
// ❌ Add Previous / Next buttons to navigate between pages.
//    Previous is disabled on page 1. Next is disabled on the last page.
//
// ❌ Add page number buttons (1, 2, 3 ...) so the user can jump directly to a page.
//    The current page button should look visually different (bold or highlighted).
//
// ❌ Add a search bar that filters posts by title client-side.
//    When search changes, reset to page 1.
//    If filtered results are empty, show "No results found".
//
// ❌ Extract a PostCard component with typed props:
//    - PostCard receives: post
//    - Pagination and search state live in App, not PostCard

// Requirements:
// - No `any` types
// - key prop on all mapped elements
// - Page numbers update correctly when search filters results
// - Do not fetch on every page change — fetch once, paginate client-side

// Start here 👇

export default function App() {
  return <></>
}
