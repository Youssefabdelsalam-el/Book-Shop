import React from 'react'

export default function TitelCardForm({Titel , information , inform}) {
  return (
    <div className='flex flex-col items-center'>
        <h1 className='text-[#D9176C] font-semibold'>{Titel}</h1>
        <p className='text-[#22222280]'>{information}</p>
        <p className='text-[#22222280]'>{inform}</p>
    </div>
  )
}
