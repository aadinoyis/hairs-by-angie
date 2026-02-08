"use client"
import { useCartContext } from "@/app/context/cart"

const items = [
  {
    id: "1",
    title: "Volume",
    description: "For thin, fine and oily hair",
    category: "Shampoo",
    price: "$50"
  },
  {
    id: "2",
    title: "Volume",
    description: "For thin, fine and oily hair",
    category: "Shampoo",
    price: "$50"
  },
]

export default function Cart() {
  const {toggleCart} = useCartContext()

  return (
    <div className="w-full bg-white max-w-90 h-screen fixed top-0 right-0 py-8 px-4 flex flex-col z-10">
      <div className="flex justify-between items-end mb-2">
        <h1 className="font-amarante text-4xl font-semibold tracking-tight text-black">Cart</h1>
        
        <button onClick={toggleCart} className="underline tracking-light text-sm text-brown">CLOSE</button>
      </div>

      <div className="w-full flex flex-col gap-4">
        {
          items.map((item, index) => (
            <div className="w-full flex gap-4 items-center">
              <div className="bg-brown h-22 w-15"></div>
              <div className="flex flex-col gap-1">
                <h2 className="font-amarante uppercase text-sm tracking-tight text-black">{item.title}</h2>
                <h4 className="font-amarante uppercase tracking-tight text-black italic text-xs">{item.price}</h4>

                <div className="w-full flex gap-4 items-center justify-between">
                  <input type="number" className="border-2 border-black text-xs tracking-light text-brown w-20 py-2 text-center"/>
                  <a href="#" className="text-sm font-bold tracking-light text-brown text-right">Remove</a>
                </div>
              </div>
            </div>
          ))
        }
      </div>

      <div className="flex flex-col justify-self-end mt-auto">
        <div className="flex justify-between">
          <h3 className="text-lg">Estimated total</h3>
          <h2 className="font-amarante uppercase tracking-tight text-black italic text-lg">GHC 00.00</h2>
        </div>
        <button className="bg-gold tracking-light text-brown w-full py-4 text-center">Checkout</button>
      </div>
    </div>
  )
}

