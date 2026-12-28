import { useContext } from "react"
import { Link } from "react-router-dom"
import { WishlistContext } from "../context/WishlistContext"
import ProductCard from "../components/ProductCard"
import "../ui.scss"

function Wishlist() {
  const { wishlist } = useContext(WishlistContext)

  return (
    <div className="ui">
      <h2>Wishlist ({wishlist.length})</h2>
      {wishlist.length === 0 && <p>Тандалмалар бош. <Link to="/shop" className="ui-link">Дүкөнгө өтүү</Link></p>}
      <div className="ui-grid">{wishlist.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </div>
  )
}

export default Wishlist