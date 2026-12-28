import Header from "../components/Header"
import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'

function RegisterLoyouts() {
  return (
    <div>
      <Header/>
      <Outlet/>
      <Footer/>
    </div>
  )
}

export default RegisterLoyouts
