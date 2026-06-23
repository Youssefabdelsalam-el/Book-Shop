import React from 'react'
export default function Cardform({ children }) {
  return (
    <div className='Cardform flex flex-col gap-[40PX] justify-center items-center mt-15'>
      { children }
    </div>
  )
}
