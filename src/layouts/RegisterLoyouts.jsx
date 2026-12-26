import React from 'react'
import RegisHeader from '../ShopHeader/RegisHeader'
import { Outlet } from 'react-router-dom'
import ShopFooter from '../ShopHeader/ShopFooter'

function RegisterLoyouts() {
  return (
    <div>
      <RegisHeader/>
      <Outlet/>
      <ShopFooter/>
    </div>
  )
}

export default RegisterLoyouts
