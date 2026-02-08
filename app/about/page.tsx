import Image from "next/image";

export default function About() {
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
              ABOUT US
            </h1>
            <p className="text-lg leading-8 tracking-widest text-white">
              WHAT WE ARE
            </p>

            <a href="#" className="bg-brown text-lg tracking-light text-gold w-60 py-4 mt-8">CONTINUE</a>
          </div>
        </div>

        
        <div className="w-full py-16 px-8 sm:py-32 sm:px-16 text-brown flex flex-col sm:flex-row gap-4">
          <div className="w-full flex flex-col gap-8">
            <div>
              <h1 className="font-amarante text-3xl sm:text-4xl font-semibold tracking-tight text-black">
                BUILDING THE BRAND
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
        </div>
        <div className="w-full py-16 px-8 sm:py-32 sm:px-16 text-brown flex flex-col sm:flex-row gap-4">
          <div className="w-full flex flex-col gap-8">
            <div>
              <h1 className="font-amarante text-3xl sm:text-4xl font-semibold tracking-tight text-black">
                OUR RATING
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
        </div>
      </main>
    </div>
  );
}
