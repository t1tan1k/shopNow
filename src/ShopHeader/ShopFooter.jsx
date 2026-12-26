import qr from "../assets/images/Qrcode 1.png"
import app from "../assets/images/Frame 718.png"
import { Link } from 'react-router-dom'

function ShopFooter() {
  return (
        <div className='footer'>
          <div className='footer-div'>
            <div className='footer-1'>
                <h5>Exclusive</h5>
                <h6>Subscribe</h6>
                <p>Get 10% off your first order</p>
                <div className="footer-1-1">
                <input type="text"  placeholder='Enter your email'/>
                <i className="bi bi-send"></i>
                </div>
            </div>
            <div className='footer-1'>
                <h5>Support</h5>
                <h6>111 Bijoy sarani, Dhaka, <br /> 
                 DH 1515, Bangladesh.</h6>
                 <p>exclusive@gmail.com</p>
                 <span>+88015-88888-9999</span>
            </div>
            <div className='footer-1'>
                <Link to="/account"><h5>Account</h5></Link>
                <h6>My Account</h6>
                <Link to="/signup"><p>Login / Register</p></Link>
                <Link to='/cart'><span>Cart</span></Link>
                <Link to="/wishlist"><span>Wishlist</span></Link>
                <Link to="/shop"><span>Shop</span></Link>
            </div>
            <div className='footer-1'>
                <h5>Quick Link</h5>
                <h6>Privacy Policy</h6>
                <p>Terms Of Use</p>
                <span>FAQ</span>
                <Link to="/contact"><span>Contact</span></Link>
                <Link to="/productdetail"><span>ProductDetail</span></Link>
            </div>
            
            <div className='footer-1'>
                <h5>Download App</h5>
                <p>Save $3 with App New User Only</p>
                <div className='footer-img'>
                    <img src={qr} alt="" />
                    <img src={app} alt="" />
                </div>
                <div className='footer-icons'>
                    <i className="bi bi-facebook"></i>
                    <i className="bi bi-twitter"></i>
                    <i className="bi bi-instagram"></i>
                    <i className="bi bi-apple"></i>
                </div>
            </div>
          </div>
        </div>
  )
}

export default ShopFooter
