import { Outlet } from "react-router-dom"
import Footer from '../components/Footer'
import Header from "../components/Header"

function ShopLayouts() {
  return (
        <div className="shop-layout">
        <Header />
        <main className="shop-content">
          <Outlet />
        </main>
        <Footer/>
      </div>
  )
}

export default ShopLayouts