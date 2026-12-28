import { Link } from "react-router-dom"
import "./Footer.scss"

const links = [
  ["/", "Home"], ["/shop", "Shop"], ["/cart", "Cart"], ["/wishlist", "Wishlist"],
  ["/account", "Account"], ["/about", "About"], ["/contact", "Contact"],
]

function Footer() {
  return (
    <footer className="end">
      <p className="end-logo">Exclusive</p>
      <nav>
        {links.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
      </nav>
      <div className="end-icons">
        {["instagram", "facebook", "twitter-x"].map((name) => (
          <i key={name} className={`bi bi-${name}`}></i>
        ))}
      </div>
      <p className="end-copy">© {new Date().getFullYear()} ShopNow</p>
    </footer>
  )
}

export default Footer