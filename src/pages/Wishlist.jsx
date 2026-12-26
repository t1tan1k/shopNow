import "./Wishlist.scss"
import { useContext, useEffect, useState } from "react"
import { WishlistContext } from "../context/WishlistContext"
import { CartContext } from "../context/CartContext"

function Wishlist() {
  const { wishlist, setWishlist } = useContext(WishlistContext)
  const { setCart } = useContext(CartContext)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function FakeStore() {
      try {
        const res = await fetch('https://fakestoreapi.com/products')
        if (!res.ok) throw new Error(`Error: ${res.status}`)
        const data = await res.json()
        setProducts(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    FakeStore()
  }, [])

  function RemoveWishlist(id) {
    setWishlist((prevWishlist) => prevWishlist.filter((p) => p.id !== id))
  }

  function AddToCart(product) {
    setCart((prevCart) => {
      const exenting = prevCart.find((item) => item.id === product.id)

      if (exenting) {
        return prevCart.map((item) =>
          item.id === product.id
          ? { ...item, quantity: item.quantity + 1}
          : item
        )
      }
      return [ ...prevCart, { ...product, quantity: 1}]
    })
  }

  function MoveAllToBag() {
    setCart((prev) => {
      const updatedCart = [ ...prev]

      wishlist.forEach((product) =>{
        const exenting = updatedCart.find((item) => item.id === product.id)

        if (exenting) {
          exenting.quantity += 1
        } else {
          updatedCart.push({ ...product, quantity: 1})
        }
      })
      return updatedCart
    })
    setWishlist([])
  }

  if (loading) return <p>Loading...</p>
  if (error) return <p>{error}</p>

  return (
    <div className='wishlist'>
      <div className="wishlist-1">
        <h3>Wishlist ({wishlist.length})</h3>
        <button onClick={MoveAllToBag}>Move All To Bag</button>
      </div>
      <div className="today-3">
        {wishlist.length === 0 ? (
          <p>Wishlist is empty</p>
        ) : (
          wishlist.map((p) => (
                  <div className="today-3-1" key={p.id}>
                  <div className="today-3-1-grey">
                  <img src={p.image} alt={p.title} />
                  <span>-35%</span>

                  <h4 onClick={() => RemoveWishlist(p.id)}>
                  <i className="bi bi-trash3"></i>
                  </h4>

                  <button 
                  className="today-3-1-btn"
                  onClick={() => AddToCart(p)}
                  >
                  <i className="bi bi-cart3"></i> Add To Cart
                  </button>

                  </div>
                  <p>{p.title}</p>
                  <div className="psan">
                    <span>{p.price}</span>
                    <p>$1160</p>
                  </div>
                </div>
          ))
        )}

      </div>

      <div className="wishlist-3">
        <div>
            <button></button>
            <h3>Just For You</h3>
        </div>
        <button>See All</button>
      </div>

      <div className="today-3">
        {products.slice(0, 4).map((p) =>(
                  <div className="today-3-1" key={p.id}>
                  <div className="today-3-1-grey">
                  <img src={p.image} alt={p.title} />
                  <span>-40%</span>
                  <h4><i className="bi bi-eye"></i></h4>
                  <button 
                  className="today-3-1-btn"
                  onClick={() => AddToCart(p)}
                  >
                  <i className="bi bi-cart3"></i> Add To Cart
                  </button>
                  </div>
                  <p>{p.title}</p>
                  <div className="psan">
                    <span>{p.price}</span>
                    <p>$1160</p>
                  </div>
                  <div className="ip">
                  <i className="bi bi-star"></i>
                  <i className="bi bi-star"></i>
                  <i className="bi bi-star"></i>
                  <i className="bi bi-star"></i>
                  <i className="bi bi-star"></i>
                  <p>({p.rating.count})</p>
                  </div>
                </div>

        ))}
      </div>
    </div>
  )
}

export default Wishlist
