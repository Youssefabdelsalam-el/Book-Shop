import React from 'react'

export default function Search() {
  return (
     <div className="search-container ">

      <input type="text" placeholder="Search" className="search-input flex-1 bg-transparent pl-6.25 text-[18px] text-[#333] outline-none placeholder:text-[#b5b5b5]" />
      
      <button className="voice-btn flex cursor-pointer items-center justify-center px-3.75 text-[#b5b5b5]" aria-label="Voice search"><svg className=' hover:text-[#777]' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 14 14"><path d="M0 0h14v14H0z" fill="none" /><path fill="currentColor" fill-rule="evenodd" d="M6.75 0a2.946 2.946 0 0 0-2.946 2.946v3.425a2.946 2.946 0 1 0 5.892 0V2.946A2.946 2.946 0 0 0 6.75 0M6 12.008v1.212a.75.75 0 0 0 1.5 0v-1.213a5.25 5.25 0 0 0 5-5.244a.75.75 0 0 0-1.5 0a3.75 3.75 0 0 1-3.75 3.75h-1a3.75 3.75 0 0 1-3.75-3.75a.75.75 0 1 0-1.5 0a5.25 5.25 0 0 0 5 5.245" clip-rule="evenodd" /></svg>
      </button>
    
      <button className="search-btn flex h-full w-16.25 cursor-pointer items-center justify-center bg-[#e60067] text-white hover:bg-[#c20056]" aria-label="Submit search"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5A6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5S14 7.01 14 9.5S11.99 14 9.5 14" /></svg>

      </button>
      
    </div>
  )
}
