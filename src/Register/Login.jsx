import { useContext, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"
import "../ui.scss"

function Login() {
  const { setUser } = useContext(AuthContext)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  function submit(e) {
    e.preventDefault()
    const { email, password } = Object.fromEntries(new FormData(e.target))
    const users = JSON.parse(localStorage.getItem("users")) || []
    const found = users.find((u) => u.email === email && u.password === password)
    if (!found) return setError("Email же пароль туура эмес")
    setUser(found)
    localStorage.setItem("currentUser", JSON.stringify(found))
    navigate("/")
  }

  return (
    <div className="ui ui-auth">
      <form className="ui-box" onSubmit={submit}>
        <h2>Log in</h2>
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password" required />
        {error && <p>{error}</p>}
        <button className="ui-btn">Log In</button>
        <Link to="/signup" className="ui-link">Create an account</Link>
      </form>
    </div>
  )
}

export default Login