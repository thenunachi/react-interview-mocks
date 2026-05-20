// This is the existing app. Do not modify this file.
// Read it to understand the data shape and what's already built.
// Mock Interview — 35 minutes
// The task:

// You have a starter app in src/exercises/mock1/ProductList.tsx.

// Extend it to do the following:

// Fetch products from https://fakestoreapi.com/products and display them — show title, price, and category for each product
// Show a loading state while fetching, and an error state if it fails
// Add a text input that filters the displayed products by title as the user types — no new fetch, just filter the existing list
// Extract a ProductCard component that receives a single product as props and renders it
// Rules:

// All state and types must be correctly typed in TypeScript
// ProductCard must have a typed props interface
// Work in ProductList.tsx — you can create ProductCard.tsx in the same folder
// Start the timer now. Show me when done.
import { useState, useEffect } from "react";


export interface ProductDet {
  title: string;
  price: number;
  category: string
}
export default function ProductList() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [details, setDetails] = useState<ProductDet[]>([]);
  const [inputText, setInputText] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://fakestoreapi.com/products`)
        setDetails(await res.json());
      }
      catch (err) {
        setError((err as Error).message)
      }
      finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, []);
  const filteredProducts = details.filter((p) => p.title.toLowerCase().includes(inputText.toLowerCase()))

  if (loading) return <>Loading</>
  if (error) return <>{error}</>

  return (
    <>
      <input
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="search by title"
      />
      {filteredProducts.map((p) => (
        <ProductCard
          title={p.title}
          category={p.category}
          price={p.price}
        />
      ))}
    </>

  )
}
export function ProductCard({title,category,price}:ProductDet){
  return(
    <>
    <span>{title}  {price} {category}</span>
    </>
  )
}