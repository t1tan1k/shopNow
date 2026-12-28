import { Link } from "react-router-dom"
import "./Categories.scss"

const categories = [
  ["Phones", "phone"],
  ["Computers", "pc-display-horizontal"],
  ["SmartWatch", "smartwatch"],
  ["Camera", "camera"],
  ["HeadPhones", "headphones"],
  ["Gaming", "controller"],
]

function Categories() {
  return (
    <section className="cats">
      <h3>Browse By Category</h3>
      <div className="cats-list">
        {categories.map(([name, icon]) => (
          <Link to="/shop" className="cats-item" key={name}>
            <span><i className={`bi bi-${icon}`}></i></span>
            {name}
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Categories