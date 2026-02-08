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
export default function Shop() {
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
              EXPLORE THE 'HAIRS BY ANGIE' BOOKS & VLOGS
            </h1>
          
            <a href="#" className="bg-brown text-lg tracking-light text-gold w-60 py-4 mt-8">CONTINUE</a>
          </div>
        </div>


        <div className="w-full py-16 px-8 sm:py-32 sm:px-16 text-brown">
          <div className="mb-8 flex justify-center items-end">
            <div className="text-center">
              <h1 className="font-amarante text-4xl font-semibold tracking-tight text-black">
                RELEASED RECENTLY
              </h1>
              <p className="text-black">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. <br />
                Assumenda alias ducimus error odit quod?
              </p>
            </div>
          </div>

          <div className="w-full">
            <div className="w-full flex flex-wrap gap-4 sm:gap-8">
              {
                hairs.map((hair, index) => (
                  <div key={index} className="flex flex-col">
                    <div className="bg-white p-2 h-40 w-40 sm:h-50 sm:w-50"></div>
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
        </div>
      </main>
    </div>
  );
}
