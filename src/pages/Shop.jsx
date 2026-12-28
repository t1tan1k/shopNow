import { useContext, useEffect, useState } from "react"
import { SearchContext } from "../product/SearchContext"
import ProductCard from "../components/ProductCard"
import "../ui.scss"

function Shop() {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState("Loading...")
  const [category, setCategory] = useState("all")
  const { search } = useContext(SearchContext)

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => { setProducts(data); setStatus("") })
      .catch(() => setStatus("Товарлар жүктөлбөй калды"))
  }, [])

  const categories = ["all", ...new Set(products.map((p) => p.category))]
  const shown = products.filter((p) =>
    (category === "all" || p.category === category) &&
    p.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="ui">
      <h2>All Products</h2>
      <p>
        {categories.map((c) => (
          <button key={c} className={c === category ? "ui-btn" : "ui-link"} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </p>
      {status && <p>{status}</p>}
      <div className="ui-grid">{shown.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </div>
  )
}

export default Shop