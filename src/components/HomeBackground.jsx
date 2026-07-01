import React from 'react'

export default function HomeBackground({img , style}) {
  return (
    <div className='HomeBackgrond relative overflow-hidden'>
        <img className={style} src={img} alt="" />
    </div>
  )
}
