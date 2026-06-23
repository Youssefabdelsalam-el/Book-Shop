import React from 'react'
import TitelCardForm from './TitelCardForm'
import Input from './Input'
import Button from './Button'
import PasswordInput from './PasswordInput'
import Checkbox from './Checkbox'

export default function Createform() {
  return (
    <>
    <TitelCardForm Titel={"Forget Password?"} information={"Create a strong password"} inform={"your new password must be different from previous one"}/>
        <PasswordInput passtitel={"Password"} placeholder={"Enter password"}/>
        <PasswordInput passtitel={"Confirm password"} placeholder={"Confirm password"}/>
        <Checkbox checkboxtitel={"Remember me"}/>
        <Button text={"Reset password"}/>
    </>
  )
}
