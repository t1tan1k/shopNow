import { Link } from "react-router-dom"
import { ThemeContext } from "../context/ThemeContext"
import { useContext } from "react"
import { useState } from "react"

function RegisHeader() {
    const { theme, toggleTheme } = useContext(ThemeContext)
    const [menuOpen, setMenuOpen] = useState(false)
  return (
        <header className='header'>
        <div className='header-top'>
            <div className='header-p'>
                <p>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! <span>ShopNow</span></p>
                <div>
                <h6>English</h6>
                <button onClick={toggleTheme}>
                {theme === 'light' ? '' : ''}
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
                </nav>

                <button
                 className="burger"
                 onClick={() => setMenuOpen(!menuOpen)}
                 >
                 <i className="bi bi-list"></i>
                 </button>

                <div>
                    <div>
                        <i className="bi bi-search"></i>
                        <input type="text" placeholder="What are you looking for?"  />
                    </div>
                </div>
            </div>
        </div>
    </header>
  )
}

export default RegisHeader
