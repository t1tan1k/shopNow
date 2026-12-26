import "./NotFound.scss"
import { Link } from "react-router-dom"

function NotFound() {
  return (
    <div className="found">
        <div className="found-span">
        <Link to="/"><span>Home</span></Link>
        <span>/</span>
        <p>404 Error</p>
      </div>

      <div className="found-1">
        <h1>404 Not Found</h1>
        <p>Your visited page not found. You may go home page.</p>
      </div>

     <div className="found-3">
         <button>Back to home page</button>
     </div>
    </div>
  )
}

export default NotFound
