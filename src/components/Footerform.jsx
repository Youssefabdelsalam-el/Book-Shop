import {Link} from "react-router-dom"
import React from 'react'

export default function Footerform({text, linkText, href}) {
  return (
    <div>
      <h1 className='text-xl'>{text}{' '}<span><Link className='text-[#D9176C]' to={href}>{linkText}</Link></span></h1>
      
    </div>
  )
}
