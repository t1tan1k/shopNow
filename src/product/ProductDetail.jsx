import "./ProductDetail.scss"
import { useContext, useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { CartContext } from "../context/CartContext"
import { WishlistContext } from "../context/WishlistContext"

function ProductDetail() {
  const { id } = useParams()
  const { setCart } = useContext(CartContext)
  const { setWishlist } = useContext(WishlistContext)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [count, setCount] = useState(1)

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Loading...</p>

  const product = products.find((p) => p.id === Number(id))
  if (!product) return <p>Товар табылган жок</p>

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  function addToCart() {
    setCart((prev) =>
      prev.some((i) => i.id === product.id)
        ? prev.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + count } : i)
        : [...prev, { ...product, quantity: count }]
    )
  }

  function addToWishlist() {
    setWishlist((prev) =>
      prev.some((i) => i.id === product.id) ? prev : [...prev, product]
    )
  }

  return (
    <div className="detail">
      <div className="detail-1">
        <Link to="/shop"><span>Shop</span></Link>
        <span>/</span>
        <span className="span-active">{product.title}</span>
      </div>

      <div className="detail-div">
        <div className="detail-div-2">
          <div><img src={product.image} alt={product.title} /></div>
        </div>
        <div className="detail-div-3">
          <h3>{product.title}</h3>
          <div className="div-3-1"><p>({product.rating.count} Reviews)</p></div>
          <span>${product.price}</span>
          <p>{product.description}</p>

          <div className="div-3-4">
            <div className="div-3-4-1">
              <button className="btn-1" onClick={() => setCount((c) => Math.max(1, c - 1))}>-</button>
              <button className="btn-2">{count}</button>
              <button className="btn-3" onClick={() => setCount((c) => c + 1)}>+</button>
            </div>
            <div className="div-3-4-2">
              <button onClick={addToCart}>Add To Cart</button>
            </div>
            <div className="div-3-4-3">
              <button onClick={addToWishlist}><i className="bi bi-heart"></i></button>
            </div>
          </div>
        </div>
      </div>

      <div className="today-1">
        <button></button>
        <p>Related Item</p>
      </div>
      <div className="today-3">
        {related.map((p) => (
          <Link to={`/product/${p.id}`} className="today-3-1" key={p.id} onClick={() => setCount(1)}>
            <div className="today-3-1-grey"><img src={p.image} alt={p.title} /></div>
            <p>{p.title}</p>
            <div className="psan"><span>${p.price}</span></div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default ProductDetail