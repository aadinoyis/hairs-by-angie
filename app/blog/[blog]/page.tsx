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

export default function Blog() {
  return (
    <div className="flex min-h-screen items-center justify-center font-san">
      <main className="flex min-h-screen w-full flex-col items-center justify-betwee sm:items-start">
        
        <div className="w-full py-16 px-8 sm:py-32 sm:px-16 text-brown flex flex-col gap-4">
          <div className="w-full flex flex-col items-center text-center gap-8">
            <div>
              <span className="uppercase text-xs">CATEGORY</span>
              <h1 className="font-amarante text-3xl sm:text-4xl font-semibold tracking-tight text-black">
                TODAY
              </h1>
              <p className="text-black">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. <br />
                Assumenda alias ducimus error odit quod?
              </p>
            </div>
          </div>

          <div className="w-full">
              <div className="bg-white p-2 h-100 w-full"></div>             
          </div>
          <p className="text-black text-left">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. <br />
            Assumenda alias ducimus error odit quod?
          </p>
        </div>
      </main>
    </div>
  );
}
