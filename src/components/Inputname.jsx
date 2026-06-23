import React from 'react'

export default function Inputname() {
  return (
    <div>
         <div className='flex gap-4'>
            <div>
            <label>First Name</label>
            <input className='flex flex-col gap-10 justify-center items-center border border-[#22222233] rounded-lg p-4 w-70' type="text" placeholder='First Name'/>
            </div>
           <div>
            <label>Last Name</label>
            <input className='flex flex-col gap-10 justify-center items-center border border-[#22222233] rounded-lg p-4 w-70' type="text" placeholder='Last Name'/>
            </div>
        </div>
    </div>
  )
}
