import apple from "../assets/images/1200px-Apple_gray_logo 1.svg"
import iphone from '../assets/images/hero_endframe__cvklg0xk3w6e_large 2.png'
import "./Iphone.scss"

function Iphone() {
  return (
    <div className='iphone'>
      <div className='iphone-div'>

        <div className='iphone-left'>
        <p>Woman’s Fashion</p>
        <p>Men’s Fashion</p>
        <p>Electronics</p>
        <p>Home & Lifestyle</p>
        <p>Medicine</p>
        <p>Sports & Outdoor</p>
        <p>Baby’s & Toys</p>
        <p>Groceries & Pets</p>
        <p>Health & Beauty</p>
      </div>

      <div className='iphone-right'>
        <div className='iphone-right-left'>
            <div>
                <img src={apple} alt="" />
                <p>iPhone 14 Series</p>
            </div>
            <h2>Up to 10% <br />
             off Voucher</h2>

             <a href="#">Shop Now</a>
        </div>
        <div className='iphone-right-rigth'>
            <img src={iphone} alt="" />
        </div>
      </div>

      </div>
    </div>
  )
}

export default Iphone
