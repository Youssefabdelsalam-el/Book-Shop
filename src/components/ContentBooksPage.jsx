import React from 'react'
import Search from './Search'
import { useNavigate } from 'react-router-dom'

export default function ContentBooksPage() {
  const navigate = useNavigate();

  return (
    <div className='grid grid-cols-[380px_1fr]'>

        <div className='filter pl-15 py-15 pr-4 flex flex-col gap-8'>
            <div className='titel flex items-center gap-4'>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="none" stroke="#000" stroke-linecap="round" stroke-miterlimit="10" stroke-width="1.5" d="M21.25 12H8.895m-4.361 0H2.75m18.5 6.607h-5.748m-4.361 0H2.75m18.5-13.214h-3.105m-4.361 0H2.75m13.214 2.18a2.18 2.18 0 1 0 0-4.36a2.18 2.18 0 0 0 0 4.36Zm-9.25 6.607a2.18 2.18 0 1 0 0-4.36a2.18 2.18 0 0 0 0 4.36Zm6.607 6.608a2.18 2.18 0 1 0 0-4.361a2.18 2.18 0 0 0 0 4.36Z" /></svg>
                <h1 className='font-semibold text-[24px]'>Filter</h1>
            </div>

            <div className='select bg-[#FFFFFF] w-74 rounded-lg p-4 flex flex-col gap-2'>
                <div className='titel flex items-center justify-between'>
                  <h1 className='text-[#d9176c80]'>Categories</h1>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><g fill="none" fill-rule="evenodd"><path d="M24 0v24H0V0zM12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.019-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z" /><path fill="#d9176c80" d="M12.707 15.707a1 1 0 0 1-1.414 0L5.636 10.05A1 1 0 1 1 7.05 8.636l4.95 4.95l4.95-4.95a1 1 0 0 1 1.414 1.414z" /></g></svg>
                </div>
                <div className='checkBoks'>


                 <div className='flex items-center justify-between'>
                  <span className='flex items-center gap-2'><input type="checkbox" defaultChecked className="checkbox checkbox-success" />All Categories</span>
                  <p className='text-[#22222280]'>(1450)</p>
                 </div>

                  <div className='flex items-center justify-between'>
                  <span className='flex items-center gap-2'><input type="checkbox" defaultChecked className="checkbox checkbox-success" />Business</span>
                  <p className='text-[#22222280]'>(140)</p>
                 </div>

                  <div className='flex items-center justify-between'>
                  <span className='flex items-center gap-2'><input type="checkbox" defaultChecked className="checkbox checkbox-success" />Kids</span>
                  <p className='text-[#22222280]'>(309)</p>
                 </div>

                  <div className='flex items-center justify-between'>
                  <span className='flex items-center gap-2'><input type="checkbox" defaultChecked className="checkbox checkbox-success" />Art</span>
                  <p className='text-[#22222280]'>(102)</p>
                 </div>

                  <div className='flex items-center justify-between'>
                  <span className='flex items-center gap-2'><input type="checkbox" defaultChecked className="checkbox checkbox-success" />History</span>
                  <p className='text-[#22222280]'>(204)</p>
                 </div>

                  <div className='flex items-center justify-between'>
                  <span className='flex items-center gap-2'><input type="checkbox" defaultChecked className="checkbox checkbox-success" />Romance</span>
                  <p className='text-[#22222280]'>(89)</p>
                 </div>

                  <div className='flex items-center justify-between'>
                  <span className='flex items-center gap-2'><input type="checkbox" defaultChecked className="checkbox checkbox-success" />Fantasy</span>
                  <p className='text-[#22222280]'>(47)</p>
                 </div>

                  <div className='flex items-center justify-between'>
                  <span className='flex items-center gap-2'><input type="checkbox" defaultChecked className="checkbox checkbox-success" />Self Help</span>
                  <p className='text-[#22222280]'>(163)</p>
                 </div>

                  <div className='flex items-center justify-between'>
                  <span className='flex items-center gap-2'><input type="checkbox" defaultChecked className="checkbox checkbox-success" />Cooking</span>
                  <p className='text-[#22222280]'>(211)</p>
                 </div>

                  <div className='flex items-center justify-between'>
                  <span className='flex items-center gap-2'><input type="checkbox" defaultChecked className="checkbox checkbox-success" />Sports</span>
                  <p className='text-[#22222280]'>(92)</p>
                 </div>

                 <h1 className='flex justify-center font-semibold text-[18px] text-[#D9176C]'>Load More</h1>
                 
                </div>
            </div>

            <div className='bg-[#FFFFFF] w-74 rounded-lg p-4 flex flex-col gap-2'>
              <div className='flex items-center justify-between '>
                <h1 className='font-semibold text-[18px]'>Publisher</h1>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 1024 1024"><path d="M0 0h1024v1024H0z" fill="none" /><path fill="#000" d="M340.9 149.3a30.6 30.6 0 0 0 0 42.8L652.7 512L341 831.9a30.6 30.6 0 0 0 0 42.7a29 29 0 0 0 41.7 0l331.6-340.3a32 32 0 0 0 0-44.6L382.6 149.4a29 29 0 0 0-41.7 0z" /></svg>
              </div>
            </div>

            <div className='bg-[#FFFFFF] w-74 rounded-lg p-4 flex flex-col gap-2'>
              <div className='flex items-center justify-between '>
                <h1 className='font-semibold text-[18px]' >Year</h1>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 1024 1024"><path d="M0 0h1024v1024H0z" fill="none" /><path fill="#000" d="M340.9 149.3a30.6 30.6 0 0 0 0 42.8L652.7 512L341 831.9a30.6 30.6 0 0 0 0 42.7a29 29 0 0 0 41.7 0l331.6-340.3a32 32 0 0 0 0-44.6L382.6 149.4a29 29 0 0 0-41.7 0z" /></svg>
              </div>
            </div>

        </div>

        <div className='CardBooks border-l border-[#2222221A] pl-6 py-15'>

          <div className='search flex gap-6.5'>
            <div className="relative w-189.5">
              <input type="text" placeholder="Search" className="w-full h-12 flex justify-start  border-[#D9176C] rounded-[50px]  outline-none pl-12 pr-12 text-gray-700 placeholder-gray-400 bg-[#FFFFFF]"/>
              <svg className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl cursor-pointer' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="#D9176C" d="M18 10c0-4.41-3.59-8-8-8s-8 3.59-8 8s3.59 8 8 8c1.85 0 3.54-.63 4.9-1.69l5.1 5.1L21.41 20l-5.1-5.1A8 8 0 0 0 18 10M4 10c0-3.31 2.69-6 6-6s6 2.69 6 6s-2.69 6-6 6s-6-2.69-6-6" /></svg>
              <div className="absolute right-11 top-1/2 -translate-y-1/2 w-px h-6 bg-gray-200"></div>
              <svg className='absolute right-15 top-1/2 -translate-y-1/2 text-gray-400 text-xl' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 14 14"><path d="M0 0h14v14H0z" fill="none" /> <g fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round"> <path d="M9.5 6.5a2.5 2.5 0 1 1-5 0V3a2.5 2.5 0 1 1 5 0z" /> <path d="M12 7a4.49 4.49 0 0 1-4.5 4.5h-1A4.49 4.49 0 0 1 2 7m5 4.5v2" /> </g> </svg>
           </div>

              <button className="w-[170px] h-[52px] rounded-xl border border-[#E8E8E8] bg-white flex items-center justify-between px-5">
                <span className="text-[#8E8E8E] text-[15px]">Sort by</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path d="M9 6L15 12L9 18" stroke="#777" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
          </div>

          <div className='buttons flex items-center gap-3 mt-6'>
            <button className='rounded-lg border border-[#00000033] py-2.5 px-6 hover:bg-[#D9176C80] cursor-pointer hover:text-[#F5F5F5]'>Business</button>
            <button className='rounded-lg border border-[#00000033] py-2.5 px-6 hover:bg-[#D9176C80] cursor-pointer hover:text-[#F5F5F5]'>Self Help</button>
            <button className='rounded-lg border border-[#00000033] py-2.5 px-6 hover:bg-[#D9176C80] cursor-pointer hover:text-[#F5F5F5]'>History</button>
            <button className='rounded-lg border border-[#00000033] py-2.5 px-6 hover:bg-[#D9176C80] cursor-pointer hover:text-[#F5F5F5]'>Romance</button>
            <button className='rounded-lg border border-[#00000033] py-2.5 px-6 hover:bg-[#D9176C80] cursor-pointer hover:text-[#F5F5F5]'>Fantasy</button>
            <button className='rounded-lg border border-[#00000033] py-2.5 px-6 hover:bg-[#D9176C80] cursor-pointer hover:text-[#F5F5F5]'>Art</button>
            <button className='rounded-lg border border-[#00000033] py-2.5 px-6 hover:bg-[#D9176C80] cursor-pointer hover:text-[#F5F5F5]'>Kids</button>
            <button className='rounded-lg border border-[#00000033] py-2.5 px-6 hover:bg-[#D9176C80] cursor-pointer hover:text-[#F5F5F5]'>Music</button>
            <button className='rounded-lg border border-[#00000033] py-2.5 px-6 hover:bg-[#D9176C80] cursor-pointer hover:text-[#F5F5F5]'>Cooking</button>
          </div>

          <div className='cards mt-10 flex flex-col gap-15'>
            <div className='book flex gap-6 w-200'>
              <img className='w-43.25 h-63.25' src="Book 6.png" alt="book photo" />
              <div className='details flex flex-col gap-8.75'>

                <div>
                  <div className='title flex items-center justify-between'>
                    <h1 className='font-bold'>Rich Dad And Poor Dad</h1>
                    <p className='text-[#EBC305] border-amber-200 border py-2 px-3'>25% Discount code: Ne212</p>
                  </div>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo. Aliquam in justo varius, sagittis neque ut, malesuada leo.</p>
                </div>

                <div className='flex justify-between'>

                  <div className='left flex flex-col gap-1'>
                    <span className='flex items-center gap-2 text-[#00000080]'><img src="star.png" alt="" />(210 Review)</span>
                    <p className='text-[#00000080] flex items-center gap-0.5'>Rate:<span className='text-[#222222]'>4.2</span></p>
                    <p className='text-[#00000080] flex justify-between '>Author<span>Year</span></p>
                    <p className='text-[#222222] flex justify-between '>Robert T. Kiyosaki<span>1997</span></p>
                  </div>

                  <div className='right flex flex-col gap-6'>
                    <h1 className='font-bold text-2xl flex justify-end'>$40.00</h1>
                    <div className='flex items-center gap-4'>
                      <button onClick={() => navigate("/singelpage/1")} className='flex items-center gap-2.5 bg-[#D9176C] py-3 px-4 rounded-lg text-[#ffffff] cursor-pointer'>Add to cart <span><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="currentColor" d="M17 18c-1.11 0-2 .89-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2M1 2v2h2l3.6 7.59l-1.36 2.45c-.15.28-.24.61-.24.96a2 2 0 0 0 2 2h12v-2H7.42a.25.25 0 0 1-.25-.25q0-.075.03-.12L8.1 13h7.45c.75 0 1.41-.42 1.75-1.03l3.58-6.47c.07-.16.12-.33.12-.5a1 1 0 0 0-1-1H5.21l-.94-2M7 18c-1.11 0-2 .89-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2" /></svg></span></button>
                      <svg className='rounded-lg border border-solid border-[#D9176C] p-1 cursor-pointer ' xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="#d9176c" d="M4.24 12.25a4.2 4.2 0 0 1-1.24-3A4.25 4.25 0 0 1 7.25 5c1.58 0 2.96.86 3.69 2.14h1.12A4.24 4.24 0 0 1 15.75 5A4.25 4.25 0 0 1 20 9.25c0 1.17-.5 2.25-1.24 3L11.5 19.5zm15.22.71C20.41 12 21 10.7 21 9.25A5.25 5.25 0 0 0 15.75 4c-1.75 0-3.3.85-4.25 2.17A5.22 5.22 0 0 0 7.25 4A5.25 5.25 0 0 0 2 9.25c0 1.45.59 2.75 1.54 3.71l7.96 7.96z" /></svg>
                    </div>
                  </div>

                </div>



              </div>
            </div>

             <div className='book flex gap-6 w-200'>
              <img className='w-43.25 h-63.25' src="Book 2.png" alt="book photo" />
              <div className='details flex flex-col gap-8.75'>

                <div>
                  <div className='title flex items-center justify-between'>
                    <h1 className='font-bold'>Rich Dad And Poor Dad</h1>
                    <p className='text-[#EBC305] border-amber-200 border py-2 px-3'>25% Discount code: Ne212</p>
                  </div>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo. Aliquam in justo varius, sagittis neque ut, malesuada leo.</p>
                </div>

                <div className='flex justify-between'>

                  <div className='left flex flex-col gap-1'>
                    <span className='flex items-center gap-2 text-[#00000080]'><img src="star.png" alt="" />(210 Review)</span>
                    <p className='text-[#00000080] flex items-center gap-0.5'>Rate:<span className='text-[#222222]'>4.2</span></p>
                    <p className='text-[#00000080] flex justify-between '>Author<span>Year</span></p>
                    <p className='text-[#222222] flex justify-between '>Robert T. Kiyosaki<span>1997</span></p>
                  </div>

                  <div className='right flex flex-col gap-6'>
                    <h1 className='font-bold text-2xl flex justify-end'>$40.00</h1>
                    <div className='flex items-center gap-4'>
                      <button onClick={() => navigate("/singelpage/2")} className='flex items-center gap-2.5 bg-[#D9176C] py-3 px-4 rounded-lg text-[#ffffff] cursor-pointer'>Add to cart <span><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="currentColor" d="M17 18c-1.11 0-2 .89-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2M1 2v2h2l3.6 7.59l-1.36 2.45c-.15.28-.24.61-.24.96a2 2 0 0 0 2 2h12v-2H7.42a.25.25 0 0 1-.25-.25q0-.075.03-.12L8.1 13h7.45c.75 0 1.41-.42 1.75-1.03l3.58-6.47c.07-.16.12-.33.12-.5a1 1 0 0 0-1-1H5.21l-.94-2M7 18c-1.11 0-2 .89-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2" /></svg></span></button>
                      <svg className='rounded-lg border border-solid border-[#D9176C] p-1 cursor-pointer ' xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="#d9176c" d="M4.24 12.25a4.2 4.2 0 0 1-1.24-3A4.25 4.25 0 0 1 7.25 5c1.58 0 2.96.86 3.69 2.14h1.12A4.24 4.24 0 0 1 15.75 5A4.25 4.25 0 0 1 20 9.25c0 1.17-.5 2.25-1.24 3L11.5 19.5zm15.22.71C20.41 12 21 10.7 21 9.25A5.25 5.25 0 0 0 15.75 4c-1.75 0-3.3.85-4.25 2.17A5.22 5.22 0 0 0 7.25 4A5.25 5.25 0 0 0 2 9.25c0 1.45.59 2.75 1.54 3.71l7.96 7.96z" /></svg>
                    </div>
                  </div>

                </div>



              </div>
            </div>

             <div className='book flex gap-6 w-200'>
              <img className='w-43.25 h-63.25' src="Book 4.png" alt="book photo" />
              <div className='details flex flex-col gap-8.75'>

                <div>
                  <div className='title flex items-center justify-between'>
                    <h1 className='font-bold'>Rich Dad And Poor Dad</h1>
                    <p className='text-[#EBC305] border-amber-200 border py-2 px-3'>25% Discount code: Ne212</p>
                  </div>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo. Aliquam in justo varius, sagittis neque ut, malesuada leo.</p>
                </div>

                <div className='flex justify-between'>

                  <div className='left flex flex-col gap-1'>
                    <span className='flex items-center gap-2 text-[#00000080]'><img src="star.png" alt="" />(210 Review)</span>
                    <p className='text-[#00000080] flex items-center gap-0.5'>Rate:<span className='text-[#222222]'>4.2</span></p>
                    <p className='text-[#00000080] flex justify-between '>Author<span>Year</span></p>
                    <p className='text-[#222222] flex justify-between '>Robert T. Kiyosaki<span>1997</span></p>
                  </div>

                  <div className='right flex flex-col gap-6'>
                    <h1 className='font-bold text-2xl flex justify-end'>$40.00</h1>
                    <div className='flex items-center gap-4'>
                      <button onClick={() => navigate("/singelpage/3")} className='flex items-center gap-2.5 bg-[#D9176C] py-3 px-4 rounded-lg text-[#ffffff] cursor-pointer'>Add to cart <span><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="currentColor" d="M17 18c-1.11 0-2 .89-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2M1 2v2h2l3.6 7.59l-1.36 2.45c-.15.28-.24.61-.24.96a2 2 0 0 0 2 2h12v-2H7.42a.25.25 0 0 1-.25-.25q0-.075.03-.12L8.1 13h7.45c.75 0 1.41-.42 1.75-1.03l3.58-6.47c.07-.16.12-.33.12-.5a1 1 0 0 0-1-1H5.21l-.94-2M7 18c-1.11 0-2 .89-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2" /></svg></span></button>
                      <svg className='rounded-lg border border-solid border-[#D9176C] p-1 cursor-pointer ' xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="#d9176c" d="M4.24 12.25a4.2 4.2 0 0 1-1.24-3A4.25 4.25 0 0 1 7.25 5c1.58 0 2.96.86 3.69 2.14h1.12A4.24 4.24 0 0 1 15.75 5A4.25 4.25 0 0 1 20 9.25c0 1.17-.5 2.25-1.24 3L11.5 19.5zm15.22.71C20.41 12 21 10.7 21 9.25A5.25 5.25 0 0 0 15.75 4c-1.75 0-3.3.85-4.25 2.17A5.22 5.22 0 0 0 7.25 4A5.25 5.25 0 0 0 2 9.25c0 1.45.59 2.75 1.54 3.71l7.96 7.96z" /></svg>
                    </div>
                  </div>

                </div>



              </div>
            </div>

            <div className='flex flex-col gap-2 text-[#22222280] items-center justify-center'>
              <div className='flex items-center justify-center gap-5'>
              <svg className='cursor-pointer' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 1024 1024"><path d="M0 0h1024v1024H0z" fill="none" /><path fill="#d9176c" d="M609.4 149.4L277.8 489.6a32 32 0 0 0 0 44.7l331.6 340.3a29 29 0 0 0 41.7 0a30.6 30.6 0 0 0 0-42.7l-311.8-320L651 192.1a30.6 30.6 0 0 0 0-42.7a29 29 0 0 0-41.7 0" /></svg>
              <span className='cursor-pointer  text-[#d9176c]'>Previous</span>
              <button className="cursor-pointer w-10 h-10  bg-[#FFFFFF] hover:bg-[#D9176C] hover:text-[#ffff] text-[#D9176C] font-semibold">1</button>
              <button className="cursor-pointer w-10 h-10  bg-[#FFFFFF] hover:bg-[#D9176C] hover:text-[#ffff] text-[#D9176C] font-semibold">2</button>
              <button className="cursor-pointer w-10 h-10  bg-[#FFFFFF] hover:bg-[#D9176C] hover:text-[#ffff] text-[#D9176C] font-semibold">3</button>
              <span className="cursor-pointer text-[#D9176C] px-2 bg-[#FFFFFF]">...</span>
              <span className='cursor-pointer text-[#d9176c]'>Next</span>
              <svg className='cursor-pointer' xmlns="http://www.w3.org/2000/svg" width="12" height="24" viewBox="0 0 12 24"><path d="M0 0h12v24H0z" fill="none" /><defs><path id="SVG1pzpbdYY" fill="#d9176c" d="m7.588 12.43l-1.061 1.06L.748 7.713a.996.996 0 0 1 0-1.413L6.527.52l1.06 1.06l-5.424 5.425z" /></defs><use fill-rule="evenodd" href="#SVG1pzpbdYY" transform="rotate(-180 5.02 9.505)" /></svg>
            </div>
            <p>1-20 of 5000+ Book available</p>
            </div>
          </div>

        </div>
    </div>
  )
}