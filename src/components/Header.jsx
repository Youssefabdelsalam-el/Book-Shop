import {Link} from "react-router-dom";

export default function Header() {
  return (
    <>
       <header className=" absolute top-0 left-0 z-10 flex w-full items-center justify-between bg-black/30 pt-15 pb-10 px-10 text-white opacity-0 -translate-y-12 animate-[headerAnimation_0.8s_ease_forwards] [animation-delay:1s] ">
        <div className="head flex items-center gap-6">
          <img src="/Logo.png" alt="Logo"/>
        <div className="line h-7.5 w-px bg-gray-400/30"></div>
        <nav className="flex items-center gap-10">
            <Link className="cursor-pointer text-[18px] font-semibold hover:text-orange-500" to="">Home</Link>
            <Link className="cursor-pointer text-[18px] font-semibold hover:text-orange-500" to="">Books</Link>
            <Link className="cursor-pointer text-[18px] font-semibold hover:text-orange-500" to="">About us</Link>
        </nav>
        </div>
        <div className="buttons flex items-center gap-3">
           <Link to="/login"><button className="login cursor-pointer rounded-lg bg-pink-600 px-4 py-3 hover:bg-black/30 hover:text-pink-600">Log in</button></Link>
           <Link to="/signup"><button className="sign cursor-pointer rounded-lgborder border-pink-600 bg-white px-4 py-3 text-pink-600">Sign Up</button></Link>
        </div>
       </header>
    </>
  )
}