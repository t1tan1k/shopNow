import { useContext, useState } from "react"
import { Link, NavLink, useNavigate } from "react-router-dom"
import { SearchContext } from "../product/SearchContext"
import { ThemeContext } from "../context/ThemeContext"
import { AuthContext } from "../context/AuthContext"
import { CartContext } from "../context/CartContext"
import { WishlistContext } from "../context/WishlistContext"
import "./Header.scss"

const pages = [
  ["/", "Home", "house"],
  ["/shop", "Shop", "shop"],
  ["/cart", "Cart", "cart3"],
  ["/wishlist", "Wishlist", "heart"],
  ["/checkout", "Checkout", "credit-card"],
  ["/account", "Account", "person"],
  ["/about", "About", "info-circle"],
  ["/contact", "Contact", "telephone"],
  ["/signup", "Sign up", "person-plus"],
  ["/login", "Log in", "box-arrow-in-right"],
]

function Header() {
  const { search, setSearch } = useContext(SearchContext)
  const { theme, toggleTheme } = useContext(ThemeContext)
  const { user, setUser } = useContext(AuthContext)
  const { cart } = useContext(CartContext)
  const { wishlist } = useContext(WishlistContext)
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const close = () => setOpen(false)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const links = user ? pages.filter(([to]) => to !== "/signup" && to !== "/login") : pages

  function logout() {
    setUser(null)
    localStorage.removeItem("currentUser")
    close()
    navigate("/")
  }

  function submitSearch(e) {
    e.preventDefault()
    navigate("/shop")
  }

  return (
    <header className="nh">
      <div className="nh-bar">
        <button className="nh-icon" onClick={() => setOpen(true)} aria-label="Меню">
          <i className="bi bi-list"></i>
        </button>
        <Link to="/" className="nh-logo">Exclusive</Link>

        <form className="nh-search" onSubmit={submitSearch}>
          <i className="bi bi-search"></i>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="What are you looking for?" />
        </form>

        <button className="nh-icon" onClick={toggleTheme} aria-label="Тема">
          <i className={theme === "light" ? "bi bi-moon" : "bi bi-sun"}></i>
        </button>
        <Link to="/wishlist" className="nh-icon" aria-label="Wishlist">
          <i className="bi bi-heart"></i>
          {wishlist.length > 0 && <b>{wishlist.length}</b>}
        </Link>
        <Link to="/cart" className="nh-icon" aria-label="Cart">
          <i className="bi bi-cart3"></i>
          {cartCount > 0 && <b>{cartCount}</b>}
        </Link>
      </div>

      {open && <div className="nh-overlay" onClick={close}></div>}

      <aside className={open ? "nh-drawer open" : "nh-drawer"}>
        <button className="nh-icon" onClick={close} aria-label="Жабуу">
          <i className="bi bi-x-lg"></i>
        </button>
        {user && <p>Салам, {user.name}!</p>}
        <nav>
          {links.map(([to, label, icon]) => (
            <NavLink key={to} to={to} onClick={close}>
              <i className={`bi bi-${icon}`}></i> {label}
            </NavLink>
          ))}
          {user && (
            <button onClick={logout}><i className="bi bi-box-arrow-left"></i> Logout</button>
          )}
        </nav>
      </aside>
    </header>
  )
}

export default Header