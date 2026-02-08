"use client"

export default function Footer() {
  return (
    <footer className="w-full py-16 px-8 sm:py-32 sm:px-16 bg-brown text-white">
      <div className="flex flex-col gap-8 sm:flex-row justify-between">
        <div className="flex flex-col gap-2 max-w-80">
          <strong>JOIN THE CLUB</strong>
          <input type="text" className="w-full h-12 p-2 text-gold bg-transparent border-b-2 border-gold" placeholder="youremail@mail.com"/>
          <button className="bg-gold text-sm tracking-light text-brown w-24 py-2 text-center">SUBSCRIBE</button>
          <p className="text-sm">By providing your email address, you agree to receive 
            occational marketing emails from HAIRS BY ANGIE. You can unsubscribe at anytime.</p>
        </div>
        <ul className="flex flex-col h-24 gap-x-16 gap-y-2 flex-wrap text-sm">
          <li><a href="/" className="text-gold">HOME</a></li>
          <li><a href="/shop">SHOP</a></li>
          <li><a href="/learn">LEARN</a></li>
          <li><a href="/about">ABOUT</a></li>
          <li><a href="/contact">CONTACT</a></li>
          <li><a href="/blog">BLOG</a></li>
        </ul>
      </div>
      
        <h1 className="font-amarante text-[64px] sm:text-[210px] font-semibold tracking-tight">
          HAIRS BY ANGIE
        </h1>
      
      <div className="text-sm">Copywright &copy; {new Date().getFullYear()} HAIRS BY ANGIE.</div>
    </footer>
  )
}
