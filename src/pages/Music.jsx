import "./Music.scss"
import kalk from "../assets/images/Frame 694.png"
import koloko from "../assets/images/Ellipse 23.png"

function Music() {
  return (
    <div className="music">
      <div className="music-left">
        <h5>Categories</h5>
        <h1>Enhance Your <br /> Music Experience</h1>
        <div className="music-1">
            <div>
                <span>23</span>
                <p>Hours</p>
            </div>
            <div>
                <span>05</span>
                <p>Days</p>
            </div>
            <div>
                <span>59</span>
                <p>Minutes</p>
            </div>
            <div>
                <span>35</span>
                <p>Seconds</p>
            </div>
        </div>
        <button>Buy Now!</button>
      </div>
      <div className="music-right">
        <img src={koloko} alt="" className="koloko"/>
        <img src={kalk} alt="" className="kalk"/>
      </div>
    </div>
  )
}

export default Music
