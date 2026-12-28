import { useContext } from "react"
import { Link, useNavigate } from "react-router-dom"
import { CartContext } from "../context/CartContext"
import "../ui.scss"

function Checkout() {
  const { cart, setCart } = useContext(CartContext)
  const navigate = useNavigate()
  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0)

  function submit(e) {
    e.preventDefault()
    alert("Буйрутма кабыл алынды!")
    setCart([])
    navigate("/")
  }

  if (cart.length === 0) {
    return <div className="ui"><h2>Себет бош</h2><Link to="/shop" className="ui-btn">Дүкөнгө өтүү</Link></div>
  }

  return (
    <div className="ui">
      <h2>Checkout</h2>
      <div className="ui-cart">
        <form className="ui-box ui-form" onSubmit={submit}>
          <input placeholder="Name" required />
          <input placeholder="Address" required />
          <input placeholder="City" required />
          <input type="tel" placeholder="Phone" required />
          <input type="email" placeholder="Email" required />
          <button className="ui-btn">Place Order</button>
        </form>
        <div className="ui-box">
          {cart.map((i) => <p key={i.id}>{i.title} × {i.quantity}</p>)}
          <h3>Total: ${total.toFixed(2)}</h3>
        </div>
      </div>
    </div>
  )
}

export default Checkout