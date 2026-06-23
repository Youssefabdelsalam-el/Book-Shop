import {Link} from "react-router-dom"
import React from 'react'

export default function Checkbox({checkboxtitel , checkboxtitel2,  linkcheck}) {
  return (
    <div className='flex items-center justify-between gap-2 w-full max-w-xl' >
      <div className='inpit flex gap-2 '>
      <input type="checkbox"/>
      <span>{checkboxtitel}</span>
      <span className='text-[#D9176C]'>{checkboxtitel2}</span>
      </div>

      <Link className='text-[#D9176C]' to="/forget">{linkcheck}</Link>
    </div>
  )
}
