import { useContext } from "react"
import { Link } from "react-router-dom"
import { CartContext } from "../context/CartContext"
import "../ui.scss"

function Cart() {
  const { cart, setCart } = useContext(CartContext)
  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const change = (id, step) =>
    setCart((prev) => prev.map((i) => i.id === id ? { ...i, quantity: Math.max(1, i.quantity + step) } : i))
  const remove = (id) => setCart((prev) => prev.filter((i) => i.id !== id))

  if (cart.length === 0) {
    return <div className="ui"><h2>Себет бош</h2><Link to="/shop" className="ui-btn">Дүкөнгө өтүү</Link></div>
  }

  return (
    <div className="ui">
      <h2>Cart</h2>
      <div className="ui-cart">
        <div>
          {cart.map((i) => (
            <div className="ui-row" key={i.id}>
              <img src={i.image} alt={i.title} />
              <div><p>{i.title}</p><b>${(i.price * i.quantity).toFixed(2)}</b></div>
              <div className="ui-qty">
                <button onClick={() => change(i.id, -1)}>-</button>
                <span>{i.quantity}</span>
                <button onClick={() => change(i.id, 1)}>+</button>
              </div>
              <button className="ui-link" onClick={() => remove(i.id)} aria-label="Өчүрүү"><i className="bi bi-trash3"></i></button>
            </div>
          ))}
        </div>
        <div className="ui-box">
          <h3>Total: ${total.toFixed(2)}</h3>
          <p>Shipping: Free</p>
          <Link to="/checkout" className="ui-btn">Checkout</Link>
        </div>
      </div>
    </div>
  )
}

export default Cart