import { Link } from "react-router-dom"
import "../ui.scss"

function NotFound() {
  return (
    <div className="ui ui-auth">
      <div className="ui-box">
        <h2>404</h2>
        <p>Мындай барак табылган жок.</p>
        <Link to="/" className="ui-btn">Башкы бетке</Link>
      </div>
    </div>
  )
}

export default NotFound