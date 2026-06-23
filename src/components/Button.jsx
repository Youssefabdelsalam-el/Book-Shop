import React from 'react'

export default function Button({text}) {
  return (
    <div>
        <button className='bg-[#D9176C] py-3 px-4 w-xl text-amber-50 hover:bg-[#ffffff] hover:text-[#D9176C] cursor-pointer'>{text}</button>
    </div>
  )
}
