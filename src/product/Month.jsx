import "./Month.scss"
import kyrt from "../assets/images/Frame 605.png"
import sumka from "../assets/images/Frame 606.png"
import muzuka from "../assets/images/Frame 610.png"
import chav from "../assets/images/Frame 612-2.png"

function Month() {
  return (
    <div className="month">
      <div className="month-1">
        <button></button>
        <p>This Month</p>
      </div>
      <div className="month-2">
        <h3>Best Selling Products</h3>
        <button>View All</button>
      </div>

            <div className="month-3">
              <div className="month-3-1">
                <div className="month-3-1-grey">
                <img src={kyrt} alt="game" />
                <h4><i className="bi bi-heart"></i></h4>
                <h3><i className="bi bi-eye"></i></h3>
                </div>
                <p>The north coat</p>
                <div className="psan">
                  <span>$260</span>
                  <p>$360</p>
                </div>
                <div className="ip">
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <p>(65)</p>
                </div>
              </div>
      
                <div className="month-3-1">
                <div className="month-3-1-grey">
                <img src={sumka} alt="game" />
                <h4><i className="bi bi-heart"></i></h4>
                <h3><i className="bi bi-eye"></i></h3>
                </div>
                <p>Gucci duffle bag</p>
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
                <p>(65)</p>
                </div>
              </div>
      
                <div className="month-3-1">
                <div className="month-3-1-grey">
                <img src={muzuka} alt="game" />
                <h4><i className="bi bi-heart"></i></h4>
                <h3><i className="bi bi-eye"></i></h3>
                </div>
                <p>RGB liquid CPU Cooler</p>
                <div className="psan">
                  <span>$160</span>
                  <p>$170</p>
                </div>
                <div className="ip">
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <p>(65)</p>
                </div>
              </div>
      
                <div className="month-3-1">
                <div className="month-3-1-grey">
                <img src={chav} alt="game" />
                <h4><i className="bi bi-heart"></i></h4>
                <h3><i className="bi bi-eye"></i></h3>
                </div>
                <p>Small BookSelf</p>
                <div className="psan">
                  <span>$360</span>
                  <p>$400</p>
                </div>
                <div className="ip">
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
                <p>(65)</p>
                </div>
              </div>
            </div>
    </div>
  )
}

export default Month
