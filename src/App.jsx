import { Route, Routes } from "react-router-dom"
import "./index.css"
import MainLoyouts from "./layouts/MainLoyouts"
import Home from "./pages/Home"
import ShopLayouts from "./layouts/ShopLayouts"
import Wishlist from "./pages/Wishlist"
import Cart from "./pages/Cart"
import Checkout from "./pages/Checkout"
import Account from "./pages/Account"
import Contact from "./pages/Contact"
import NotFound from "./pages/NotFound"
import About from "./pages/About"
import RegisterLoyouts from "./layouts/RegisterLoyouts"
import Signup from "./Register/Signup"
import Login from "./Register/Login"
import ProductDetail from "./product/ProductDetail"
import { SearchContext } from "./product/SearchContext"
import { useState } from "react"
import { CartProvider } from "./context/CartContext"
import Shop from "./pages/Shop"
import { WishlistProvider } from "./context/WishlistContext"
import ThemeProvider from "./context/ThemeContext"
import AuthProvider from "./context/AuthContext"
import ProtectedRoute from "./components/ProtectedRoute"
import ProductCard from "./components/ProductCard"

function App() {
  const [search, setSearch] = useState('')
  return (
    <AuthProvider>
          <ThemeProvider>
          <SearchContext.Provider value={{ search, setSearch }}>
      <CartProvider>
        <WishlistProvider>
      <div className="app">
      <Routes>

        <Route element={<MainLoyouts/>}>
        <Route path="/" element={<Home/>}/>
        </Route>

        <Route element={<ShopLayouts/>}>
        <Route path="/wishlist" element={<Wishlist/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/checkout" element={<Checkout/>}/>
        <Route 
        path="/account" 
        element={
        <ProtectedRoute>
          <Account/>
        </ProtectedRoute>
        }
        />
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="*" element={<NotFound/>}/> 
        <Route path="/product/:id" element={<ProductDetail/>}/>
        <Route path="/shop" element={<Shop/>}/>
        <Route path="/productcard" element={<ProductCard/>}/>
        </Route>

        <Route element={<RegisterLoyouts/>}>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/login" element={<Login/>}/>
        </Route>

      </Routes>
    </div>
        </WishlistProvider>
      </CartProvider>
    </SearchContext.Provider>
    </ThemeProvider>
    </AuthProvider>
  )
}

export default App
