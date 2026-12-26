import { useContext, useEffect, useState } from "react"
import { SearchContext } from "../product/SearchContext"
import "./Shop.scss"
import { CartContext } from "../context/CartContext"
import { WishlistContext } from "../context/WishlistContext"

function Shop() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const { search } = useContext(SearchContext)
  const { setCart } = useContext(CartContext)
  const { wishlist, setWishlist } = useContext(WishlistContext)

  useEffect(() => {
    async function getProducts() {
      try {
        const res = await fetch("https://fakestoreapi.com/products")

        if (!res.ok) throw new Error("Products not found")

        const data = await res.json()
        setProducts(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    getProducts()
  }, [])

  function AddToCart(product) {
    setCart((prevCart) => {
        const exentinds = prevCart.find((item) => item.id === product.id)

        if (exentinds) {
            return prevCart.map((item) => 
            item.id === product.id
            ? { ...item, quantity: item.quantity + 1}
            : item
            )
        }

        return [ ...prevCart, { ...product, quantity: 1}]
    })
  }

  function AddToWishlist(product) {
    setWishlist((prevWishlist) => {
        const result = prevWishlist.find((item) => item.id === product.id)

        if (result) {
            return prevWishlist
        }
        return [ ...prevWishlist, product]
    }) 
  }

  const filterProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <p>Loading...</p>
  if (error) return <p>{error}</p>

  return (
    <div className="shop">
      <h2>All Products</h2>

      <div className="shop-products">
        {filterProducts.map((p) => (
          <div className="shop-card" key={p.id}>
            <div>
            <img src={p.image} alt={p.title} />
            <button onClick={() => AddToWishlist(p)}><i className="bi bi-heart"></i></button>
            </div>
            <button className="today-3-1-btn" onClick={() => AddToCart(p)}>Add To Cart</button>
            <h3>{p.title}</h3>
            <p>${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Shop