import React from 'react'
import Cardform from '../components/Cardform'
import Background from '../components/Background'
import Forgetform from '../components/Forgetform'

export default function () {
  return (
    <>
    <Background/>
    <Cardform>
        <Forgetform/>
    </Cardform>
    </>
  )
}