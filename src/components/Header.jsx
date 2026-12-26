import { useContext, useState } from "react"
import "./Header.scss"
import { Link, useNavigate } from "react-router-dom"
import { SearchContext } from "../product/SearchContext"
import { ThemeContext } from "../context/ThemeContext"
import { AuthContext } from "../context/AuthContext"

function Header() {
    const { search, setSearch } = useContext(SearchContext)
    const { theme, toggleTheme } = useContext(ThemeContext)
    const [menuOpen, setMenuOpen] = useState(false)

    const { user, setUser } = useContext(AuthContext) 
    const navigate = useNavigate()

    function handleLogaut() {
        setUser(null)
        localStorage.removeItem('currentUser')
        navigate('/')
    }
  return (
    <header className={`header ${theme}`}>
        <div className='header-top'>
            <div className='header-p'>
                <p>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! <span>ShopNow</span></p>
                <div>
                <h6>English</h6>
                <button onClick={toggleTheme}>
                {theme === 'light' ? 'N' : 'D'}
                </button>
                </div>
            </div>
        </div>

        <div className="header-buttom">
            <div className="header-b-div">
                <h3>Exclusive</h3>

                <nav className={menuOpen ? 'nav-active' : 'nav'}>
                    <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
                    <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
                    <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
                    <Link to="/signup" onClick={() => setMenuOpen(false)}>Sign up</Link>
                    {/* {user ? (
                        <>
                        <span>{user.name}</span>
                        <button onClick={handleLogaut}>Logaut</button>
                        </>
                    ) : (
                        <Link to="/signup" onClick={() => setMenuOpen(false)}>Sign up</Link>
                    )} */}
                </nav>

                <button
                 className="burger"
                 onClick={() => setMenuOpen(!menuOpen)}
                 >
                 <i className="bi bi-list"></i>
                 </button>

                <div className="header-actions">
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
                    <Link to="/shop"><i className="bi bi-cart3"></i></Link>
                </div>
            </div>
        </div>
    </header>
  )
}

export default Header
