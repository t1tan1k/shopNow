import { useContext, useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { CartContext } from "../context/CartContext"
import { WishlistContext } from "../context/WishlistContext"
import "./OurProducts.scss"

function OurProducts() {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState("Loading...")
  const { setCart } = useContext(CartContext)
  const { wishlist, setWishlist } = useContext(WishlistContext)

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        if (!res.ok) throw new Error()
        return res.json()
      })
      .then((data) => {
        setProducts(data.slice(4, 12))
        setStatus("")
      })
      .catch(() => setStatus("Товарлар жүктөлбөй калды"))
  }, [])

  function addToCart(product) {
    setCart((prev) =>
      prev.some((i) => i.id === product.id)
        ? prev.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
        : [...prev, { ...product, quantity: 1 }]
    )
  }

  function toggleWishlist(product) {
    setWishlist((prev) =>
      prev.some((i) => i.id === product.id)
        ? prev.filter((i) => i.id !== product.id)
        : [...prev, product]
    )
  }

  return (
    <section className="explore">
      <h3>Explore Our Products</h3>
      {status && <p>{status}</p>}

      <div className="explore-grid">
        {products.map((p) => (
          <div className="explore-card" key={p.id}>
            <div className="explore-img">
              <Link to={`/product/${p.id}`}><img src={p.image} alt={p.title} /></Link>
              <button onClick={() => toggleWishlist(p)} aria-label="Тандалмалар">
                <i className={wishlist.some((i) => i.id === p.id) ? "bi bi-heart-fill" : "bi bi-heart"}></i>
              </button>
            </div>
            <p className="explore-title">{p.title}</p>
            <p><b>${p.price}</b> ★ {p.rating.rate} ({p.rating.count})</p>
            <button className="explore-add" onClick={() => addToCart(p)}>Add To Cart</button>
          </div>
        ))}
      </div>

      <Link to="/shop" className="explore-all">View All Products</Link>
    </section>
  )
}

export default OurProducts