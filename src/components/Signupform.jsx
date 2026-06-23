import React from 'react'
import TitelCardForm from './TitelCardForm'
import Input from './Input'
import PasswordInput from './PasswordInput'
import Checkbox from './Checkbox'
import Button from './Button'
import Footerform from './Footerform'
import Or from './Or'
import GoogleButton from './GoogleButton'
import Faceboockbutton from './Faceboockbutton'
import Inputname from './Inputname'
export default function Signupform() {
  return (
    <>
        <Inputname/>
                    <Input text={"Email"}/>
                    <PasswordInput passtitel={"Password"} placeholder={"Enter password"}/>
                    <PasswordInput passtitel={"Confirm password"} placeholder={"Enter password"}/>
                    <Checkbox checkboxtitel={"Agree with"} checkboxtitel2={"Terms & Conditions"} />
                    <Button text={"Sign Up"}/>
                    <Footerform text={"Already have an account?"} linkText={"Login"} href={"/login"}/>
                    <Or/>
                    <GoogleButton/>
                    <Faceboockbutton />
    </>
  )
}
