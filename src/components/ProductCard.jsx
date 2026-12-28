import { useContext } from "react"
import { Link } from "react-router-dom"
import { CartContext } from "../context/CartContext"
import { WishlistContext } from "../context/WishlistContext"

function ProductCard({ product }) {
  const { setCart } = useContext(CartContext)
  const { wishlist, setWishlist } = useContext(WishlistContext)
  const liked = wishlist.some((i) => i.id === product.id)
  const image = <img src={product.image} alt={product.title} />

  function add() {
    setCart((prev) => prev.some((i) => i.id === product.id)
      ? prev.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
      : [...prev, { ...product, quantity: 1 }])
  }

  function like() {
    setWishlist((prev) => liked ? prev.filter((i) => i.id !== product.id) : [...prev, product])
  }

  return (
    <div className="ui-card">
      {typeof product.id === "number" ? <Link to={`/product/${product.id}`}>{image}</Link> : image}
      <h3>{product.title}</h3>
      <button className="ui-link" onClick={like}>
        <i className={liked ? "bi bi-heart-fill" : "bi bi-heart"}></i> ${product.price}
      </button>
      <button className="ui-btn" onClick={add}>Add To Cart</button>
    </div>
  )
}

export default ProductCard