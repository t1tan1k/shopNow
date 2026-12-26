import "./Signup.scss"
import shoptel from "../assets/images/dl.beatsnoop 1.png"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"

function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  function handleSinnup() {
    if (!name || !email || !password) {
      alert('Бардык талааларды толтур')
      return
    }

    if (!email.includes('@')) {
      alert('Email туура эмес')
      return
    }

    if (password.length < 8) {
      alert('Password кеминде 8 символ болушу керек!')
      return
    }

    const users = JSON.parse(localStorage.getItem('users'))  || []

    const oldUser = users.find((item) => item.email === email )

    if (oldUser) {
      alert('Бул email мурда катталган!')
      return
    }

    const newUser = {
      name,
      email,
      password
    }

    users.push(newUser)

    localStorage.setItem('users', JSON.stringify(users))
    alert('Account ийгиликтүү түзүлдү')
    navigate('/login')

    setName('')
    setEmail('')
    setPassword('')

  }
  return (
    <div className="signup">
      <div className="signup-1">
        <img src={shoptel} alt="" />
      </div>
      <div className="signup-2">
        <h3>Create an account</h3>
        <h6>Enter your details below</h6>

        <input 
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        />
        
        <input 
        type="email" 
        placeholder="Email or Phone Number"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        />

        <input 
        type="password" 
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleSinnup}>Create Account</button>
        <button className="btn-sign"><i className="bi bi-google"></i> Sign up with Google</button>
        <p>Already have account? <Link to="/login"><span>Log in</span></Link></p>
      </div>
    </div>
  )
}

export default Signup
