"use client"
import Cart from "@/app/components/ui/cart";
import { useState } from "react";
import { useCartContext } from "@/app/context/cart";

const hair = {
  id: "1",
  title: "Volume",
  description: "For thin, fine and oily hair",
  category: "Shampoo",
  price: "$50"
}
export default function Item() {
  const {toggleCart} = useCartContext();
  const [quantity, setQuantity] = useState<number>(1);



  return (
    <div className="flex min-h-screen items-center justify-center font-san">
      <main className="flex min-h-screen w-full flex-col items-center justify-between sm:items-start">
        
        <div className="w-full sm:px-32 sm:py-16 py-8 px-8 text-brown">
          <div className="w-full flex flex-col sm:flex-row gap-8 sm:gap-24">
            <div className="bg-white p-2 h-100 sm:w-[50%] w-full"></div>
            <div className="flex flex-col gap-2 py-2">
              <span className="uppercase text-xs">{hair.category}</span>
              <h1 className="font-amarante text-4xl font-semibold tracking-tight text-black">
                {hair.title}
              </h1>
              <h2 className="font-amarante uppercase text-lg tracking-tight text-black"> 
                {hair.price}
              </h2>
              <p>{hair.description}</p>

              <div className="flex flex-col gap-4 mt-8">
                <div className="flex flex-col gap-2">
                  <h4 className="text-lg">Quantity</h4>

                  <input type="number" min={1} value={quantity} onChange={e => setQuantity(Number(e.target.value))} className="border-2 border-black w-20 h-12 p-4"/>
                </div>
                <button onClick={toggleCart} className="bg-gold tracking-light text-brown w-64 py-4 text-center">Add to Cart</button>
                <button className="bg-brown tracking-light text-gold w-64 py-4 text-center">Buy Now</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
