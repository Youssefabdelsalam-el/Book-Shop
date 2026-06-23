import React from 'react'
import TitelCardForm from './TitelCardForm'
import Input from './Input'
import Button from './Button'
export default function Forgetform() {
  return (
    <>
    <TitelCardForm Titel={"Forget Password?"} information={"Enter your email to reset your password"}/>
    <Input text={"Email"}/>
    <Button text={"Send reset code"}/>
 
    </>
  )
}
