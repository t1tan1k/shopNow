import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import "../ui.scss"

function Signup() {
  const [error, setError] = useState("")
  const navigate = useNavigate()

  function submit(e) {
    e.preventDefault()
    const user = Object.fromEntries(new FormData(e.target))
    const users = JSON.parse(localStorage.getItem("users")) || []
    if (users.some((u) => u.email === user.email)) return setError("Бул email мурда катталган")
    localStorage.setItem("users", JSON.stringify([...users, user]))
    navigate("/login")
  }

  return (
    <div className="ui ui-auth">
      <form className="ui-box" onSubmit={submit}>
        <h2>Create an account</h2>
        <input name="name" placeholder="Name" required />
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password (8+)" minLength={8} required />
        {error && <p>{error}</p>}
        <button className="ui-btn">Create Account</button>
        <Link to="/login" className="ui-link">Log in</Link>
      </form>
    </div>
  )
}

export default Signup