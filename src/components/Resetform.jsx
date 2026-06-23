import React from 'react'
import TitelCardForm from './TitelCardForm'
import Input from './Input'
import Button from './Button'
import Footerform from './Footerform'
import Otpinput from './Otpinput'

export default function Resetform() {
  return (
    <>
     <TitelCardForm Titel={"Reset your password!"} information={"Enter the 4 dights code that you received on your email"}/>
     <div className="flex gap-15 justify-center">
    <input type="text" maxLength={1} className="input input-bordered w-16 h-16 text-center text-2xl border border-[#222222] rounded-xl"/>
     <input type="text" maxLength={1} className="input input-bordered w-16 h-16 text-center text-2xl border border-[#222222] rounded-xl"/>
     <input type="text" maxLength={1} className="input input-bordered w-16 h-16 text-center text-2xl border border-[#222222] rounded-xl"/>
     <input type="text" maxLength={1} className="input input-bordered w-16 h-16 text-center text-2xl border border-[#222222] rounded-xl"/>
     </div>
         <Button text={"Reset password"}/>
          <Footerform text={"Didn’t receive a code?"} linkText={"Send again"} href={"/signup"}/>
    </>
  )
}
