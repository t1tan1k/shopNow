import "./ProductDetail.scss"
import g1 from "../assets/images/image 57.png"
import g2 from "../assets/images/image 58.svg"
import g3 from "../assets/images/image 59.svg"
import g4 from "../assets/images/image 61.svg"
import g5 from "../assets/images/image 63.png"
import game from '../assets/images/Frame 611.png'
import klav from '../assets/images/Frame 612.png'
import telev from '../assets/images/Frame 613.png'
import ctol from '../assets/images/Frame 614.png'
import { useState } from "react"

function ProductDetail() {
  const [count, setCount] = useState(0)
  return (
    <div className="detail">
      <div className="detail-1">
            <span>Account</span>
            <span>/</span>
            <span>Gaming</span>
            <span>/</span>
            <span className="span-active">Havic HV G-92 Gamepad</span>
      </div>
      <div className="detail-div">
        <div className="detail-div-1">
          <div>
            <img src={g1} alt="game" />
          </div>
          <div>
            <img src={g2} alt="game" />
          </div>
          <div>
            <img src={g3} alt="game" />
          </div>
          <div>
            <img src={g4} alt="game" />
          </div>

        </div>
        <div className="detail-div-2">
          <div>
            <img src={g5} alt="" />
          </div>
        </div>
        <div className="detail-div-3">
          <h3>Havic HV G-92 Gamepad</h3>
          <div className="div-3-1">
            <div>
            <i className="bi bi-star"></i>
            <i className="bi bi-star"></i>
            <i className="bi bi-star"></i>
            <i className="bi bi-star"></i>
            <i className="bi bi-star"></i>
            </div>

            <p>(150 Reviews)</p>

            |

            <span>In Stock</span>
          </div>
          <span>$192.00</span>
          <p>PlayStation 5 Controller Skin High quality vinyl with air <br />
          channel adhesive for easy bubble free install & mess <br />
          free removal Pressure sensitive.
          </p>

          <button></button>

          <div className="div-3-2">
            <h3>Colours:</h3>
            <span></span>
            <p></p>
          </div>

          <div className="div-3-3">
            <h3>Size:</h3>
            <button>XS</button>
            <button>S</button>
            <button className="div-3-3-active">M</button>
            <button>L</button>
            <button>XL</button>
          </div>

          <div className="div-3-4">
            <div className="div-3-4-1">
              <button onClick={() => {if(count > 0) setCount(prev => prev - 1)}} className="btn-1">-</button>
              <button className="btn-2">{count}</button>
              <button onClick={() => setCount(prev => prev + 1)} className="btn-3">+</button>
            </div>
            <div className="div-3-4-2">
              <button>Buy Now</button>
            </div>
            <div className="div-3-4-3">
              <button><i class="bi bi-heart"></i></button>
            </div>
          </div>

          <div className="div-3-5">
            <div className="div-5-1">
            <i class="bi bi-car-front-fill"></i>
            <div>
              <h6>Free Delivery</h6>
              <p>Enter your postal code for Delivery Availability</p>
            </div>
            </div>
            <div className="div-5-2">
              <i class="bi bi-arrow-left-right"></i>
              <div>
                <h6>Return Delivery</h6>
                <p>Free 30 Days Delivery Returns. Details</p>
              </div>
            </div>
          </div>

        </div>
      </div>
        <div className="today-1">
        <button></button>
        <p>Related Item</p>
      </div>
            <div className="today-3">
              <div className="today-3-1">
                <div className="today-3-1-grey">
                <img src={game} alt="game" />
                <span>-40%</span>
                <h4><i className="bi bi-heart"></i></h4>
                <h3><i className="bi bi-eye"></i></h3>
                </div>
                <p>HAVIT HV-G92 Gamepad</p>
                <div className="psan">
                  <span>$120</span>
                  <p>$160</p>
                </div>
                <div className="ip">
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <p>(88)</p>
                </div>
      
              </div>
      
                <div className="today-3-1">
                <div className="today-3-1-grey">
                <img src={klav} alt="game" />
                <span>-35%</span>
                <h4><i className="bi bi-heart"></i></h4>
                <h3><i className="bi bi-eye"></i></h3>
                <button className="today-3-1-btn">Add To Cart</button>
                </div>
                <p>AK-900 Wired Keyboard</p>
                <div className="psan">
                  <span>$960</span>
                  <p>$1160</p>
                </div>
                <div className="ip">
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <p>(75)</p>
                </div>
              </div>
      
                <div className="today-3-1">
                <div className="today-3-1-grey">
                <img src={telev} alt="game" />
                <span>-30%</span>
                <h4><i className="bi bi-heart"></i></h4>
                <h3><i className="bi bi-eye"></i></h3>
                </div>
                <p>IPS LCD Gaming Monitor</p>
                <div className="psan">
                  <span>$370</span>
                  <p>$400</p>
                </div>
                <div className="ip">
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <p>(99)</p>
                </div>
              </div>
      
                <div className="today-3-1">
                <div className="today-3-1-grey">
                <img src={ctol} alt="game" />
                <span>-25%</span>
                <h4><i className="bi bi-heart"></i></h4>
                <h3><i className="bi bi-eye"></i></h3>
                </div>
                <p>S-Series Comfort Chair </p>
                <div className="psan">
                  <span>$375</span>
                  <p>$400</p>
                </div>
                <div className="ip">
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <p>(99)</p>
                </div>
              </div>
            </div>
    </div>
  )
}

export default ProductDetail
