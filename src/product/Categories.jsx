import "./Categories.scss"

function Categories() {
  return (
    <div className="categories">
      <div className="categories-1">
        <button></button>
        <p>Categories</p>
      </div>

      <div className="categories-2">
        <h3>Browse By Category</h3>
        <div>
          <button><i className="bi bi-arrow-left"></i></button>
          <button><i className="bi bi-arrow-right"></i></button>
        </div>
      </div>

      <div className="categories-3">
        <div className="categories-3-div">
            <i className="bi bi-phone fs-3"></i>
            <p>Phones</p>
        </div>
        <div className="categories-3-div">
            <i className="bi bi-pc-display-horizontal"></i>
            <p>Computers</p>
        </div>
        <div className="categories-3-div">
           <i className="bi bi-smartwatch"></i>
            <p>SmartWatch</p>
        </div>
        <div className="categories-3-div-active">
            <i className="bi bi-camera"></i>
            <p>Camera</p>
        </div>
        <div className="categories-3-div">
            <i className="bi bi-headphones"></i>
            <p>HeadPhones</p>
        </div>
        <div className="categories-3-div">
            <i className="bi bi-controller"></i>
            <p>Gaming</p>
        </div>
      </div>

    </div>
  )
}

export default Categories
