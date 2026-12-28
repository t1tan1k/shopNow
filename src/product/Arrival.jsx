import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import "./Arrival.scss"

const cards = [
  { category: "electronics", title: "Electronics", text: "Техника жана гаджеттер" },
  { category: "women's clothing", title: "Women’s Collections", text: "Аялдар кийими" },
  { category: "men's clothing", title: "Men’s Collections", text: "Эркектер кийими" },
  { category: "jewelery", title: "Jewelery", text: "Зергер буюмдары" },
]

function Arrival() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then(setProducts)
      .catch(() => setProducts([]))
  }, [])

  return (
    <section className="fresh">
      <h3>New Arrival</h3>
      <div className="fresh-grid">
        {cards.map((card) => {
          const product = products.find((p) => p.category === card.category)
          return (
            <Link to={product ? `/product/${product.id}` : "/shop"} className="fresh-card" key={card.category}>
              <div>
                <h4>{card.title}</h4>
                <p>{card.text}</p>
                <span>Shop Now</span>
              </div>
              {product && <img src={product.image} alt={product.title} />}
            </Link>
          )
        })}
      </div>
    </section>
  )
}

export default Arrival