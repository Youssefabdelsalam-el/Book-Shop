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

export default function Lginform() {
  return (
    <>
        <TitelCardForm Titel={"Welcome Back!"}/>
            <Input text={"Email"}/>
            <PasswordInput passtitel={"Password"} placeholder={"Enter password"}/>
            <Checkbox checkboxtitel={"Remember me"} linkcheck={"Forget password?"}/>
            <Button text={"Login"}/>
            <Footerform text={"Don’t have an account?"} linkText={"Signup"} href={"/signup"}/>
            <Or/>
            <GoogleButton/>
            <Faceboockbutton/>
    </>
  )
}
