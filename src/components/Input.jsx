import React from 'react'

export default function Input({text}) {
  return (
    <div>
      <label>{text}</label>
      <input className='flex flex-col gap-10 justify-center items-center border border-[#22222233] rounded-lg p-4 w-xl' type="Email" placeholder='example@gmail.com' />
    </div>
  )
}


