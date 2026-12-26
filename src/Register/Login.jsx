import { useContext, useState } from "react"
import shoptel from "../assets/images/dl.beatsnoop 1.png"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const { user, setUser } = useContext(AuthContext)

  const navigate = useNavigate()

  function handleLogin(){
    if (!email || !password) {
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

    const users = JSON.parse(localStorage.getItem('users'))

    const foundUser = users.find((item) => 
      item.email === email && item.password === password
    )

    if (foundUser) {
      setUser(foundUser)
      localStorage.setItem('currentUser', JSON.stringify(foundUser))

      alert('Ийгиликтүү кирдиң!')
      navigate("/")
    } else {
      alert('Email же Password туура эмес')
    }

    setEmail('')
    setPassword('')

  }
  return (
        <div className="signup">
          <div className="signup-1">
            <img src={shoptel} alt="" />
          </div>
          <div className="signup-2">
            <h3>Log in to Exclusive</h3>
            <h6>Enter your details below</h6>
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

            <div className="signup-2-1">
            <button onClick={handleLogin}>Log In</button>
            <span>Forget Password?</span>
            </div>
          </div>
        </div>
  )
}

export default Login
