// Mock 18 — Shopping Cart
// Time: 40 minutes
// No Google. Think out loud.

import { useReducer } from "react"

export interface Product {
  id: number
  name: string
  price: number
}

export interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
}

export interface CartState {
  items: CartItem[]
}

type CartAction =
  | { type: "ADD_ITEM"; payload: Product }
  | { type: "REMOVE_ITEM"; payload: { id: number } }
  | { type: "INCREMENT"; payload: { id: number } }
  | { type: "DECREMENT"; payload: { id: number } }
  | { type: "CLEAR_CART" }

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case "ADD_ITEM": {
      const exists = state.items.find(item => item.id === action.payload.id)
      if (exists) {
        return {
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        }
      }
      return { items: [...state.items, { ...action.payload, quantity: 1 }] }
    }
    case "REMOVE_ITEM":
      return { items: state.items.filter(item => item.id !== action.payload.id) }

    case "INCREMENT":
      return {
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

    case "DECREMENT":
      return {
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 }
            : item
        )
      }

    case "CLEAR_CART":
      return { items: [] }

    default:
      return state
  }
}

export const PRODUCTS: Product[] = [
  { id: 1, name: "Laptop",     price: 999 },
  { id: 2, name: "Phone",      price: 499 },
  { id: 3, name: "Headphones", price: 199 },
  { id: 4, name: "Keyboard",   price: 89  },
  { id: 5, name: "Mouse",      price: 49  },
]

export default function App() {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })

  const total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalQuantity = state.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div>
      <h2>Products</h2>
      {PRODUCTS.map(product => (
        <div key={product.id}>
          <span>{product.name} — ${product.price}</span>
          <button onClick={() => dispatch({ type: "ADD_ITEM", payload: product })}>
            Add to Cart
          </button>
        </div>
      ))}

      <h2>{totalQuantity > 0 ? `Cart (${totalQuantity} items)` : "Cart (empty)"}</h2>

      {state.items.map(item => (
        <div key={item.id}>
          <span>{item.name} — ${item.price} × {item.quantity}</span>
          <button onClick={() => dispatch({ type: "INCREMENT", payload: { id: item.id } })}>+</button>
          <button onClick={() => dispatch({ type: "DECREMENT", payload: { id: item.id } })}>−</button>
          <button onClick={() => dispatch({ type: "REMOVE_ITEM", payload: { id: item.id } })}>Remove</button>
        </div>
      ))}

      <p>Total: ${total}</p>

      {state.items.length > 0 && (
        <button onClick={() => dispatch({ type: "CLEAR_CART" })}>Clear Cart</button>
      )}
    </div>
  )
}
