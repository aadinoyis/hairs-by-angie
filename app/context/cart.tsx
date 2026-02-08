"use client"
import { useState, createContext, useContext } from "react"

interface CartType {
  isCart: boolean,
  toggleCart: () => void
}

export const CartContext = createContext< CartType | undefined>(undefined);

export default function CartProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isCart, setIsCart] = useState<boolean>(false);
  const toggleCart = () =>setIsCart(!isCart);

  return (
    <CartContext.Provider value={{
      isCart,
      toggleCart
    }}>
      {children}
    </CartContext.Provider>
  )
}


export const useCartContext = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("Cart context must be defined")
  }
  return context;
}