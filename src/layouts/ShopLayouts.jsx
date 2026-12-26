import { Outlet } from "react-router-dom"
import ShopFooter from "../ShopHeader/ShopFooter"
import ShopHeader from "../ShopHeader/ShopHeader"

function ShopLayouts() {
  return (
        <div className="shop-layout">
        <ShopHeader />
        <main className="shop-content">
          <Outlet />
        </main>
        <ShopFooter/>
      </div>
  )
}

export default ShopLayouts