import {Link} from "react-router-dom"
import React from 'react'

export default function BestSeller() {
  return (
    <div className='BestSeller flex flex-col gap-12.5 justify-center items-center bg-[#3B2F4A] w-full h-198.75 mt-40 py-40'>
        <div className='flex flex-col justify-center items-center'>
            <h1 className='text-[#ffff] font-bold'>Best Seller</h1>
            <p className='text-[#ffffff8e] font-normal'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et </p>
            <p className='text-[#ffffff8e] font-normal'>ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo.</p>
        </div>
        <div className="books-slider">
           <div className="books-track">
               <img src="Book 1.jpg" />
               <img src="Book 2.png" />
               <img src="Book 3.jpg" />
               <img src="Book 4.png" />
               <img src="Book 5.jpg" />
               <img src="Book 6.png" />
               <img src="Book 7.jpg" />
               <img src="Book 8.jpg" />
               <img src="Book 1.jpg" />
               <img src="Book 2.png" />
               <img src="Book 3.jpg" />
               <img src="Book 4.png" />
               <img src="Book 5.jpg" />
               <img src="Book 6.png" />
               <img src="Book 7.jpg" />
               <img src="Book 8.jpg" />
               <img src="Book 1.jpg" />
               <img src="Book 2.png" />
               <img src="Book 3.jpg" />
               <img src="Book 4.png" />
               <img src="Book 5.jpg" />
               <img src="Book 6.png" />
               <img src="Book 7.jpg" />
               <img src="Book 8.jpg" />
           </div>
        </div>
        <Link to=""><button className="bg-[#D9176C] rounded-lg py-3 px-4 text-[#ffff] cursor-pointer">Shop now</button></Link>
    </div>
  )
}
