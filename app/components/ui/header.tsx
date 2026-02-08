"use client"
import { useCartContext } from "@/app/context/cart";
import { useState } from "react"
import Cart from "./cart";

export default function Header() {
  const {isCart, toggleCart} = useCartContext();
  
  const [showMenu, setShowMenu] = useState<boolean>(false);
  const toggleMenu = () => setShowMenu(!showMenu);

  return (
    <>
      <header className="w-full bg-brown text-white tracking-widest text-xs flex items-center justify-between gap-4 py-8 px-8 sm:px-16">
        <a href="/" className="font-amarante text-lg tracking-tighter sm:text-xl">HAIRS BY ANGIE</a>
        <ul className="hidden gap-4 justify-center items-center">
          <li><a href="/" className="text-gold">HOME</a></li>
          <li><a href="/shop">SHOP</a></li>
          <li><a href="/learn">LEARN</a></li>
          <li><a href="/about">ABOUT</a></li>
          <li><a href="/contact">CONTACT</a></li>
          <li><a href="/blog">BLOG</a></li>
        </ul>
        <div className="flex items-center gap-2">
          <button onClick={toggleCart} className="bg-gold text-xs sm:text-sm tracking-light text-brown w-24 py-2 text-center">CART</button>
          <button onClick={toggleMenu} className="bg-white text-xs sm:text-sm tracking-light text-brown w-24 py-2 text-center">MENU</button>
        </div>
      </header>
      {
        showMenu &&
        <div>
          <ul className="bg-white gap-4 flex flex-col p-8">
            <li><a href="/" className="text-gold">HOME</a></li>
            <li><a href="/shop">SHOP</a></li>
            <li><a href="/learn">LEARN</a></li>
            <li><a href="/about">ABOUT</a></li>
            <li><a href="/contact">CONTACT</a></li>
            <li><a href="/blog">BLOG</a></li>
          </ul>
        </div>
      }
      {
        isCart &&
        <Cart/>
      }
    </>
  )
}
