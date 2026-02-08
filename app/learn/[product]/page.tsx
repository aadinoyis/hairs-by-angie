import Image from "next/image";

const product = {
  id: "1",
  title: "Volume",
  description: "For thin, fine and oily hair",
  category: "Shampoo",
  price: "$50"
}
export default function Product() {
  return (
    <div className="flex min-h-screen items-center justify-center font-san">
      <main className="flex min-h-screen w-full flex-col items-center justify-betwee sm:items-start">
        
        <div className="w-full sm:px-32 sm:py-16 py-8 px-8 text-brown">
          <div className="flex flex-col sm:flex-row gap-8 sm:gap-24 items-center">
            <div className="bg-white p-2 h-150 sm:w-[50%] w-full">
              
            </div>
            <div className="w-full flex flex-col gap-2 sm:py-32 sm:pr-16 ">
              <span className="uppercase text-xs">{product.category}</span>
              <h1 className="font-amarante text-4xl font-semibold tracking-tight text-black">
                {product.title}
              </h1>
          
              <p>{product.description}</p>

              <div className="flex gap-4 mt-8">
                <button className="bg-brown tracking-light text-gold w-64 py-4 text-center">Get Now - <span>{product.price}</span></button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
