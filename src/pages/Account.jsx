import { useContext, useState } from "react"
import { AuthContext } from "../context/AuthContext"
import "../ui.scss"

function Account() {
  const { user, setUser } = useContext(AuthContext)
  const [saved, setSaved] = useState(false)

  function submit(e) {
    e.preventDefault()
    const { name } = Object.fromEntries(new FormData(e.target))
    const updated = { ...user, name }
    const users = JSON.parse(localStorage.getItem("users")) || []
    localStorage.setItem("users", JSON.stringify(users.map((u) => u.email === user.email ? updated : u)))
    localStorage.setItem("currentUser", JSON.stringify(updated))
    setUser(updated)
    setSaved(true)
  }

  return (
    <div className="ui ui-auth">
      <form className="ui-box" onSubmit={submit}>
        <h2>My Account</h2>
        <p>{user.email}</p>
        <input name="name" defaultValue={user.name} required />
        <button className="ui-btn">Save Changes</button>
        {saved && <p>Сакталды</p>}
      </form>
    </div>
  )
}

export default Account