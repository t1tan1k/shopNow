import "./About.scss"
import ekikyz from "../assets/images/portrait-two-african-females-holding-shopping-bags-while-reacting-something-their-smartphone 1.png"
import person1 from "../assets/images/Frame 874.png"
import person2 from "../assets/images/Frame 875.png"
import person3 from "../assets/images/Frame 876.png"
import FREE from "../product/Free"
import { Link } from "react-router-dom"

function About() {
  return (
    <div>
        <div className="about">
        <div className="about-span">
        <Link to="/"><span>Home</span></Link>
        <span>/</span>
        <p>404 Error</p>
      </div>

      <div className="about-our">
        <div className="about-left">
            <h2>Our Story</h2>
            <p>Launced in 2015, Exclusive is South Asia’s premier online shopping <br />
            makterplace with an active presense in Bangladesh. Supported <br />
            by wide range of tailored marketing, data and service solutions, <br />
            Exclusive has 10,500 sallers and 300 brands and serves 3 <br />
            millioons customers across the region. 
            </p>
            <p>Exclusive has more than 1 Million products to offer, growing at a <br />
            very fast. Exclusive offers a diverse assotment in categories <br />
            ranging  from consumer.</p>
        </div>

        <div className="about-right">
            <img src={ekikyz} alt="eki" />
        </div>
      </div>

      <div className="about-2">
        <div className="shop-1">
            <i className="bi bi-shop"></i>
            <span>10.5k </span>
            <p>Sallers active our site</p>
        </div>
        <div className="shop-1-active">
            <i className="bi bi-currency-dollar"></i>
            <span>33k</span>
            <p>Mopnthly Produduct Sale</p>
        </div>
        <div className="shop-1">
            <i className="bi bi-bag-check"></i>
            <span>45.5k </span>
            <p>Customer active in our site</p>
        </div>
        <div className="shop-1">
            <i className="bi bi-gem"></i>
            <span>25k</span>
            <p>Anual gross sale in our site</p>
        </div>
      </div>

      <div className="about-3">
        <div className="person-1">
            <img src={person1} alt="" />
            <h6>Tom Cruise</h6>
            <p>Founder & Chairman</p>
            <div>
            <i className="bi bi-facebook"></i>
            <i className="bi bi-twitter"></i>
            <i className="bi bi-instagram"></i>
            </div>
        </div>
        <div className="person-1">
            <img src={person2} alt="" />
            <h6>Emma Watson</h6>
            <p>Managing Director</p>
            <div>
            <i className="bi bi-facebook"></i>
            <i className="bi bi-twitter"></i>
            <i className="bi bi-instagram"></i>
            </div>
        </div>
            <div className="person-1">
            <img src={person3} alt="" />
            <h6>Will Smith</h6>
            <p>Product Designer</p>
            <div>
            <i className="bi bi-facebook"></i>
            <i className="bi bi-twitter"></i>
            <i className="bi bi-instagram"></i>
            </div>
        </div>
      </div>
    </div>
    <FREE/>
    </div>
  )
}

export default About
