import React from 'react'

export default function PasswordInput({passtitel , placeholder}) {
  return (
    <div>
      <label>{passtitel}</label>
      <input className='flex flex-col gap-10 justify-center items-center border border-[#22222233] rounded-lg p-4 w-xl' type="Password" placeholder={placeholder} />
    </div>
  )
}
