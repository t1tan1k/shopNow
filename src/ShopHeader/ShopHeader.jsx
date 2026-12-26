import { useContext, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { SearchContext } from "../product/SearchContext"
import { ThemeContext } from "../context/ThemeContext"
import "./ShopHeader.scss"
import { AuthContext } from "../context/AuthContext"

function ShopHeader() {
    const { search, setSearch } = useContext(SearchContext)
    const { theme, toggleTheme } = useContext(ThemeContext)
    const [menuOpen, setMenuOpen] = useState(false)
    const [accountOpen, setAccountOpen] = useState(false)
    const { user, setUser } = useContext(AuthContext)
    const navigate = useNavigate

    function handleLogaut() {
        setUser(null)
        localStorage.removeItem('currentUser')
        setAccountOpen(false)
        navigate('/')
    }
  return (
        <header className={`header-2 ${theme}`}>
        <div className='header-top-2'>
            <div className='header-p-2'>
                <p>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! <span>ShopNow</span></p>
                <div>
                <h6>English</h6>
                <button onClick={toggleTheme}>
                {theme === 'light' ? 'N' : 'D'}
                </button>
                </div>
            </div>
        </div>

        <div className="header-buttom-2">
            <div className="header-b-div-2">
                <h3>Exclusive</h3>

                <nav className={menuOpen ? 'nav-active' : 'nav'}>
                    <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
                    <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
                    <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
                    <Link to="/signup" onClick={() => setMenuOpen(false)}>Sign up</Link>
                </nav>

                <button className="burger" onClick={() => setMenuOpen(!menuOpen)}><i className="bi bi-list"></i></button>

                <div>
                    <div>
                        <i className="bi bi-search"></i>

                        <input 
                        type="text" 
                        placeholder="What are you looking for?"  
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        />

                    </div>
                    <Link to="/wishlist"><i className="bi bi-heart"></i></Link>
                    <Link to='/shop'><i className="bi bi-cart3"></i></Link>
                    <button className="account-btn" onClick={() => setAccountOpen(!accountOpen)}>
                        <i className="bi bi-person"></i>
                    </button>

                    {user && <span className="span-name">{user.name}</span>}

                    {accountOpen && (
                        <div className="account-menu">
                            <div>
                            <p>
                                <i className="bi bi-person"></i> 
                                Manage My Account 
                            </p>
                            </div>
                            <div>
                            <p>
                                <i className="bi bi-archive"></i>
                                My Order
                            </p>
                            </div>
                            <div>
                             <p>
                                <i className="bi bi-ban"></i> 
                                My Cancellations
                            </p>
                            </div>

                            <div>
                             <p>
                                <i className="bi bi-star"></i> 
                                My Reviews
                            </p>
                            </div>

                            <div onClick={handleLogaut}>
                                <p>
                                <i className="bi bi-box-arrow-left"></i> 
                                Logout
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    </header>
  )
}

export default ShopHeader
