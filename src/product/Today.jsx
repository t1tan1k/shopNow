import "./Today.scss"
import { useContext, useEffect, useState } from "react"
import { SearchContext } from "../product/SearchContext"
import { CartContext } from "../context/CartContext"
import { useNavigate } from "react-router-dom"

function Today() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [products, setProducts] = useState([])
  const { search } = useContext(SearchContext)
  const { setCart } = useContext(CartContext)
  const [currentIndex, setCurrentIndex] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
      async function Products() {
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
    Products()

  }, [])

  useEffect(() =>{
    setCurrentIndex(0)
  }, [search])

    function AddToCart(product) {
    setCart((prevCart) => {
        const exentinds = prevCart.find((item) => item.id === product.id)

        if (exentinds) {
            return prevCart.map((item) => 
            item.id === products.id
            ? { ...item, quantity: item.quantity + 1}
            : item
            )
        }

        return [ ...prevCart, { ...product, quantity: 1}]
    })
  }

  if (loading) return <p>Loading...</p>
  if (error) return <p>{error}</p>

  const filterProducts = products.filter((t) => 
    t.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="today">
      <div className="today-1">
        <button></button>
        <p>Today’s</p>
      </div>

      <div className="today-2">
        <h3>Flash Sales</h3>
        <p>03 : 23 : 19 : 56</p>
        <div>
          <button 
          onClick={() => setCurrentIndex(currentIndex - 4)}
          disabled={currentIndex === 0}
          >
          <i className="bi bi-arrow-left"></i>
          </button>
          <button 
          onClick={() => setCurrentIndex(currentIndex + 4)}
          disabled={currentIndex + 4 >= filterProducts.length}
          >
          <i className="bi bi-arrow-right"></i>
          </button>
        </div>
      </div>

      <div className="today-3">
        {filterProducts.length === 0 ? (
          <p>Товар табылган жок</p>
        ) : (
        filterProducts.slice(currentIndex, currentIndex + 4).map((p) => (
          <div className="today-3-1" key={p.id}>
          <div className="today-3-1-grey">
          <img src={p.image} alt={p.title} />
          <span>-40%</span>
          <h4><i className="bi bi-heart"></i></h4>
          <h3><i className="bi bi-eye"></i></h3>
          <button className="today-3-1-btn" onClick={() => AddToCart(p)}>Add To Cart</button>
          </div>
          <p>{p.title}</p>
          <div className="psan">
            <span>{p.price}</span>
            <p>$160</p>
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
        ))
        )}
      </div>

      <div className="btn">
        <button className="btn-button" onClick={() => navigate('/shop')}>View All Products</button>
      </div>

    </div>
  )
}

export default Today
