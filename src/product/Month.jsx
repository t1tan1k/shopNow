import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
import { CartContext } from "../context/CartContext"
import { WishlistContext } from "../context/WishlistContext"
import kyrt from "../assets/images/Frame 605.png"
import sumka from "../assets/images/Frame 606.png"
import muzuka from "../assets/images/Frame 610.png"
import chav from "../assets/images/Frame 612-2.png"
import "./Month.scss"

const items = [
  { id: "m1", title: "The north coat", image: kyrt, price: 260, old: 360 },
  { id: "m2", title: "Gucci duffle bag", image: sumka, price: 960, old: 1160 },
  { id: "m3", title: "RGB liquid CPU Cooler", image: muzuka, price: 160, old: 170 },
  { id: "m4", title: "Small BookShelf", image: chav, price: 360, old: 400 },
]

function Month() {
  const { setCart } = useContext(CartContext)
  const { wishlist, setWishlist } = useContext(WishlistContext)
  const [preview, setPreview] = useState(null)
  const navigate = useNavigate()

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
    <section className="best">
      <div className="best-head">
        <h3>Best Selling Products</h3>
        <button className="best-press" onClick={() => navigate("/shop")}>View All</button>
      </div>

      <div className="best-grid">
        {items.map((p) => {
          const liked = wishlist.some((i) => i.id === p.id)
          return (
            <div className="best-card" key={p.id}>
              <div className="best-img">
                <img src={p.image} alt={p.title} />
                <div className="best-icons">
                  <button className="best-press" onClick={() => toggleWishlist(p)} aria-pressed={liked} aria-label="Тандалмалар">
                    <i className={liked ? "bi bi-heart-fill" : "bi bi-heart"}></i>
                  </button>
                  <button className="best-press" onClick={() => setPreview(p)} aria-label="Көрүү">
                    <i className="bi bi-eye"></i>
                  </button>
                </div>
              </div>
              <p className="best-title">{p.title}</p>
              <p><b>${p.price}</b> <s>${p.old}</s></p>
              <button className="best-press best-add" onClick={() => addToCart(p)}>Add To Cart</button>
            </div>
          )
        })}
      </div>

      {preview && (
        <div className="best-modal" onClick={() => setPreview(null)}>
          <div onClick={(e) => e.stopPropagation()}>
            <img src={preview.image} alt={preview.title} />
            <p>{preview.title} — ${preview.price}</p>
            <button className="best-press" onClick={() => setPreview(null)}>Жабуу</button>
          </div>
        </div>
      )}
    </section>
  )
}

export default Month