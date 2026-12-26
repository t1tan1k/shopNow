import "./Checkout.scss"
import telev from '../assets/images/Frame 613.png'
import game from '../assets/images/Frame 611.png'
import kart from "../assets/images/Frame 834.png"

function Checkout() {
  return (
    <div className="checkout">
      <div className="checkout-left">
        <div className="left-span">
            <span>Account</span>
            <span>/</span>
            <span>My Account</span>
            <span>/</span>
            <span>Product</span>
            <span>/</span>
            <span>View Cart</span>
            <span>/</span>
            <span className="span-active">CheckOut</span>
        </div>

        <div className="left-h1">
            <h1>Billing Details</h1>
        </div>

        <div className="left-input">
            <div className="input-1">
                <label>First Name <span>*</span></label>
                <input type="text" />
            </div>

            <div className="input-1">
                <label>Company Name</label>
                <input type="text" />
            </div>

             <div className="input-1">
                <label>Street Address<span>*</span></label>
                <input type="text" />
            </div>

            <div className="input-1">
                <label>Apartment, floor, etc. (optional)</label>
                <input type="text" />
            </div>

            <div className="input-1">
                <label>Town/City<span>*</span></label>
                <input type="text" />
            </div>

            <div className="input-1">
                <label>Phone Number<span>*</span></label>
                <input type="phone" />
            </div>

            <div className="input-1">
                <label>Email Address<span>*</span></label>
                <input type="emali" />
            </div>

            <div className="input-2">
            <input type="checkbox" />
            <p>Save this information for faster check-out next time</p>
            </div>

        </div>

      </div>
      <div className="checkout-right">
        <div className="right-1">
            <div>
                <img src={game} alt="game" width="54px" height="54px"/>
                <p>LCD Monitor</p>
            </div>
            <span>$650</span>
        </div>
        <div className="right-1">
            <div>
                <img src={telev} alt="game" width="54px" height="54px"/>
                <p>H1 Gamepad</p>
            </div>
            <span>$1100</span>
        </div>
        <div className="rigth-2">
            <p>Subtotal:</p>
            <span>$1750</span>
        </div>
        <div className="rigth-2">
            <p>Shipping:</p>
            <span>Free</span>
        </div>
        <div className="rigth-2-1">
            <p>Total:</p>
            <span>$1170</span>
        </div>
        <div className="right-3">
            <div>
                <span></span>
                <p>Bank</p>
            </div>
            <img src={kart} alt="bank" />
        </div>
        <div className="right-4">
            <span></span>
            <p>Cash on delivery</p>
        </div>
        <div className="right-5">
                <input type="text"  placeholder="Coupon Code"/>
                <button>Apply Coupon</button>
        </div>
        <div className="right-6">
            <button>Place Order</button>
        </div>
      </div>
    </div>
  )
}

export default Checkout
