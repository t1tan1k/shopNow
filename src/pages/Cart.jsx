import "./Cart.scss"
import { Link } from "react-router-dom"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"

function Cart() {
    const { cart, setCart} = useContext(CartContext)

    function ChangeQuantity(id, quantity) {
        setCart((prevCart) => prevCart.map((item) => item.id === id ? { ...item, quantity: Math.max(1, Number(quantity))} : item))
    }

    function RemoveProduct(id) {
        setCart((prevCart) => prevCart.filter((item) => item.id !== id))
    }

    const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)

  return (
        <div className="cart">
      <div>
        <Link to="/"><span className="span-active-1">Home</span></Link>
        <span>/</span>
        <span className="span-active">Cart</span>
      </div>

      <div className="cart-1">
        <div>
          <h3>Product</h3>
          <h3>Price</h3>
          <h3>Quantity</h3>
          <h3>Subtotal</h3>
        </div>
      </div>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        cart.map((item) => (
          <div className="cart-2" key={item.id}>
            <div className="cart-div">
              <div>
                <img
                  src={item.image}
                  alt={item.title}
                  width="40px"
                  height="40px"
                />
                <h3>{item.title}</h3>
              </div>

              <h3>${item.price}</h3>

              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) =>
                  ChangeQuantity(item.id, e.target.value)
                }
              />

              <h4>
                ${(item.price * item.quantity).toFixed(2)}
              </h4>

              <button onClick={() => RemoveProduct(item.id)}>
                <i class="bi bi-trash3"></i>
              </button>
            </div>
          </div>
        ))
      )}

      <div className="cart-3">
        <Link to="/shop">
          <button>Return To Shop</button>
        </Link>
        <button>Update Cart</button>
      </div>

      <div className="cart-4">
        <div className="cart-4-1">
          <input type="text" placeholder="Coupon Code" />
          <button>Apply Coupon</button>
        </div>

        <div className="cart-4-2">
          <h3>Cart Total</h3>

          <div>
            <p>Subtotal:</p>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="cart-4-2-2">
            <p>Shipping:</p>
            <span>Free</span>
          </div>

          <div className="cart-4-2-1">
            <p>Total:</p>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <Link to="/checkout">
            <button disabled={cart.length === 0}>
              Proceed to checkout
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Cart
