import "./Arrival.scss"
import ps5 from "../assets/images/ps5-slim-goedkope-playstation_large 1.png"
import kuz from "../assets/images/attractive-woman-wearing-hat-posing-black-background 1.png"
import frama from "../assets/images/Frame 707.png"
import guch from "../assets/images/Frame 706.png"

function Arrival() {
  return (
    <div className="arrival">
     <div className="month-1">
        <button></button>
        <p>Featured</p>
      </div>
      <div className="month-2">
        <h3>New Arrival</h3>
      </div>

      <div className="arrival-div">
        <div className="arrival-1">
            <img src={ps5} alt="ps5" />
            <div>
            <h5>PlayStation 5</h5>
            <p>Black and White version of the PS5  <br /> coming out on sale.</p>
            <a href="#">Shop Now</a>
            </div>
        </div>
        <div className="arrival-2">
            <div className="arrival-2-1">
                <img src={kuz} alt="" />
                <div>
                <h5>Women’s Collections</h5>
                <p>Featured woman collections that <br />
                 give you another vibe.</p>
                 <a href="#">Shop Now</a>
                </div>
            </div>
            <div className="arrival-2-2">
                <div className="arrival-2-2-1">
                    <img src={frama} alt="" />
                    <div>
                    <h5>Speakers</h5>
                    <p>Amazon wireless speakers</p>
                    <a href="#">Shop Now</a>
                    </div>
                </div>
                <div className="arrival-2-2-1">
                    <img src={guch} alt="" />
                    <div>
                    <h5>Perfume</h5>
                    <p>GUCCI INTENSE OUD EDP</p>
                    <a href="#">Shop Now</a>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Arrival
