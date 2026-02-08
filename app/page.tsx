"use client"
import Image from "next/image";

const hairs = [
  {
    id: "1",
    title: "Volume",
    description: "For thin, fine and oily hair",
    category: "Shampoo",
    price: "$50"
  },
  {
    id: "2",
    title: "Moisture",
    description: "For all skin types",
    category: "Body",
    price: "$60"
  },
  {
    id: "3",
    title: "Moisture",
    description: "For all skin types",
    category: "Body",
    price: "$60"
  },
  {
    id: "4",
    title: "Moisture",
    description: "For all skin types",
    category: "Body",
    price: "$60"
  },
  {
    id: "5",
    title: "Moisture",
    description: "For all skin types",
    category: "Body",
    price: "$60"
  },
  {
    id: "6",
    title: "Moisture",
    description: "For all skin types",
    category: "Body",
    price: "$60"
  },
]
export default function Home() {

  return (
    <div className="flex min-h-screen items-center justify-center font-san">
      <main className="flex min-h-screen w-full flex-col items-center justify-betwee sm:items-start">
        <div className="relative w-full h-screen flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <div className="w-full h-full">
            <Image
              src={"/images/IMG_7383.jpg"}
              width={1400}
              height={1400}
              alt="banner image"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute top-0 left-0 w-full h-full py-16 px-8 sm:py-32 sm:px-16 text-center flex flex-col items-center gap-4 justify-center">
            <h1 className="font-amarante text-5xl sm:text-9xl font-semibold tracking-tight text-white">
              HAIRS BY ANGIE
            </h1>
            <p className="text-base sm:text-lg leading-8 tracking-widest text-white">
              HAIR STYLES AND WIGS
            </p>

            <a href="/shop" className="bg-brown text-base sm:text-lg tracking-light text-gold w-60 py-4 mt-8">TAP TO SHOP</a>
          </div>
        </div>

        
        <div className="w-full py-16 px-8 sm:py-32 sm:px-16 text-brown">
          <div className="mb-8 flex flex-col sm:flex-row justify-between gap-4 sm:items-end">

            <div>
              <h1 className="font-amarante text-3xl sm:text-4xl font-semibold tracking-tight text-black">
                OUR AWARD WINNING PRODUCTS
              </h1>
              <p className="text-black">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. <br />
                Assumenda alias ducimus error odit quod?
              </p>
            </div>

            <a href="#" className="underline tracking-light text-sm text-brown">SHOP ALL</a>
          </div>

          <div className="w-full flex gap-8 flex-wrap">
            {
              hairs.map((hair, index) => (
                <div key={index} className="flex flex-col w-full max-w-100">
                  <div className="bg-white p-2 h-100 w-full"></div>
                  <div className="flex flex-col gap-2 py-2">
                    <span className="uppercase text-xs">{hair.category}</span>
                    <h2 className="font-amarante uppercase text-2xl tracking-tight text-black">{hair.title} - <span className="italic text-lg">{hair.price}</span></h2>
                    <p>{hair.description}</p>

                    <div className="flex gap-4 items-center">
                      <a href={`/shop/${hair.id}`} className="bg-gold text-sm tracking-light text-brown w-24 py-2 text-center">Shop Now</a>
                      <a href="#" className="bg-brown text-sm tracking-light text-gold w-24 py-2 text-center">Add to cart</a>
                    </div>
                  </div>
                </div>
              ))
            }
          </div>
        </div>

        <div className="w-full py-16 px-8 sm:py-32 sm:px-16 text-brown">
          <div className="mb-8 flex justify-center items-end">
            <div className="text-center">
              <h1 className="font-amarante text-3xl sm:text-4xl font-semibold tracking-tight text-black">
                EXPLORE THE 'HAIRS BY ANGIE' BOOKS & VLOGS
              </h1>
              <p className="text-black">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. <br />
                Assumenda alias ducimus error odit quod?
              </p>
            </div>
          </div>

          <div className="w-full overflow-x-scroll">
            <div className="w-full flex gap-4 items-center">
              {
                hairs.map((hair, index) => (
                  <div key={index} className="flex flex-col first-of-type:ml-auto last-of-type:mr-auto">
                    <div className="bg-white p-2 h-50 w-50"></div>
                    <div className="flex flex-col gap-2 py-2 text-center">
                      <span className="uppercase text-sm">{hair.title}</span>
                      <h2 className="font-amarante uppercase text-2xl tracking-tight text-black"><span className="italic text-lg">{hair.price}</span></h2>
                      
                      <a href={`/learn/${hair.id}`} className="underline tracking-light text-sm text-brown">BUY NOW</a>
                    </div>
                  </div>
                ))
              }
            </div>
          </div>
            <div className="text-center my-2">
              <a href="#" className="ml-auto inline-block bg-brown text-sm tracking-light text-gold w-24 py-2 text-center">VIEW ALL</a>
            </div>
        </div>

        <div className="w-full py-16 px-8 sm:py-32 sm:px-16 text-brown flex flex-col sm:flex-row gap-4">
          <div className="w-full flex flex-col gap-8">
            <div>
              <h1 className="font-amarante text-3xl sm:text-4xl font-semibold tracking-tight text-black">
                ABOUT HAIRS BY ANGIE
              </h1>
              <p className="text-black">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. <br />
                Assumenda alias ducimus error odit quod?
              </p>
            </div>

            <a href="#" className="underline tracking-light text-sm text-brown">LEARN MORE</a>
          </div>

          <div className="w-full">
              <div className="bg-white p-2 h-100 w-full"></div>             
          </div>
        </div>

        <div className="w-full flex gap-2 overflow-x-hidden">
          {
            hairs.map((hair, index) => (
              <div key={index} className="flex flex-col">
                <div className="bg-white p-2 h-100 w-75"></div>
              </div>
            ))
          }
        </div>

        <div className="w-full py-16 px-8 sm:py-32 sm:px-16 text-brown">
          <div className="mb-8 flex justify-center items-end">
            <div className="text-center">
              <h1 className="font-amarante text-3xl sm:text-4xl font-semibold tracking-tight text-black">
                HAIRS BY ANGIE REVIEWS
              </h1>
              <p className="text-black">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. <br />
                Assumenda alias ducimus error odit quod?
              </p>
            </div>
          </div>

          <div className="w-full overflow-x-scroll">
            <div className="w-full flex gap-4 items-center">
              {
                hairs.map((hair, index) => (
                  <div key={index} className="flex flex-col first-of-type:ml-auto last-of-type:mr-auto">
                    <div className="bg-white p-2 h-75 w-100">
                      <span className="uppercase text-sm">{hair.title}</span>
                    </div>
                    {/* <div className="flex flex-col gap-2 py-2 text-center">
                      <h2 className="font-amarante uppercase text-2xl tracking-tight text-black"><span className="italic text-lg">{hair.price}</span></h2>
                      
                      <a href="#" className="underline tracking-light text-sm text-brown">READ</a>
                    </div> */}
                  </div>
                ))
              }
            </div>
          </div>
        </div>
      </main>
      
    </div>
  );
}
