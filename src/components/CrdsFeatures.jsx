import React from 'react'

export default function CrdsFeatures({icon , titelcard , details}) {
  return (
    <div className='features-container'>
        <div className='feature-card w-68.75  '>
            <p>{icon}</p>
            <h3 className='text-[18px] font-bold'>{titelcard}</h3>
            <p className='text-[#22222280]'>{details}</p>
        </div>
    </div>
  )
}
