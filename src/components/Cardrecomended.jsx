import React from 'react'

export default function Cardrecomended({imge , titelbook , Author , information , price}) {
  return (
    <div className='bg-[#ffff] w-162 grid grid-cols-2 gap-5 p-10 rounded-xl'>
        <img className='' src={imge} alt="" />
        <div className='flex flex-col gap-6'>
            <h1 className='text-[18px] font-bold'>{titelbook}</h1>
            <p><span className='text-[#22222280]'>Author:</span>{Author}</p>

            <p className='text-[#22222280]'>{information}</p>

            <div className='star'>
                <div className='flex flex-col gap-2'>
                    <span className='flex gap-2 text-[#22222280]'><img src="Frame 1000004764.png" alt="" />(180 Review)</span>
                    <div className='flex justify-between'>
                        <p className='text-[15px]'><span className='text-[#22222280]'>Rate:</span>4.2</p>
                        <h1 className='text-[26px] font-bold'>{price}</h1>
                    </div>
                </div>
            </div>
            <div className='button flex gap-4'>
                <button className='flex items-center justify-center text-[#ffff] gap-2 bg-[#D9176C] p-2 rounded-lg w-72.25 cursor-pointer '>Add To Cart <span><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="currentColor" d="M17 18c-1.11 0-2 .89-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2M1 2v2h2l3.6 7.59l-1.36 2.45c-.15.28-.24.61-.24.96a2 2 0 0 0 2 2h12v-2H7.42a.25.25 0 0 1-.25-.25q0-.075.03-.12L8.1 13h7.45c.75 0 1.41-.42 1.75-1.03l3.58-6.47c.07-.16.12-.33.12-.5a1 1 0 0 0-1-1H5.21l-.94-2M7 18c-1.11 0-2 .89-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2" /></svg></span></button>
                <svg className='rounded-lg border border-solid border-[#D9176C] p-1 cursor-pointer ' xmlns="http://www.w3.org/2000/svg" width="60" height="50" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="#d9176c" d="M4.24 12.25a4.2 4.2 0 0 1-1.24-3A4.25 4.25 0 0 1 7.25 5c1.58 0 2.96.86 3.69 2.14h1.12A4.24 4.24 0 0 1 15.75 5A4.25 4.25 0 0 1 20 9.25c0 1.17-.5 2.25-1.24 3L11.5 19.5zm15.22.71C20.41 12 21 10.7 21 9.25A5.25 5.25 0 0 0 15.75 4c-1.75 0-3.3.85-4.25 2.17A5.22 5.22 0 0 0 7.25 4A5.25 5.25 0 0 0 2 9.25c0 1.45.59 2.75 1.54 3.71l7.96 7.96z" /></svg>

            </div>
        </div>
    </div>
  )
}
