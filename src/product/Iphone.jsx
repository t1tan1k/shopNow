import apple from "../assets/images/1200px-Apple_gray_logo 1.svg"
import iphone from "../assets/images/hero_endframe__cvklg0xk3w6e_large 2.png"
import { Link } from "react-router-dom"
import "./Iphone.scss"

const categories = [
  "Woman’s Fashion", "Men’s Fashion", "Electronics", "Home & Lifestyle", "Medicine",
  "Sports & Outdoor", "Baby’s & Toys", "Groceries & Pets", "Health & Beauty",
]

function Iphone() {
  return (
    <section className="hero">
      <nav className="hero-chips">
        {categories.map((name) => (
          <Link to="/shop" key={name}>{name}</Link>
        ))}
      </nav>

      <div className="hero-banner">
        <div className="hero-text">
          <div className="hero-brand">
            <img src={apple} alt="Apple" />
            <span>iPhone 14 Series</span>
          </div>
          <h2>Up to 10% off Voucher</h2>
          <Link to="/shop" className="hero-btn">Shop Now</Link>
        </div>
        <img src={iphone} alt="iPhone 14" className="hero-phone" />
      </div>
    </section>
  )
}

export default Iphone