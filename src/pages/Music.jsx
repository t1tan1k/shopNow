import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import speaker from "../assets/images/Frame 694.png"
import "./Music.scss"

function Music() {
  const [seconds, setSeconds] = useState(5 * 86400 + 23 * 3600 + 59 * 60 + 35)

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(timer)
  }, [])

  const time = [
    ["Days", Math.floor(seconds / 86400)],
    ["Hours", Math.floor(seconds / 3600) % 24],
    ["Minutes", Math.floor(seconds / 60) % 60],
    ["Seconds", seconds % 60],
  ]

  return (
    <section className="sound">
      <img src={speaker} alt="Колонка" />
      <h2>Enhance Your Music Experience</h2>
      <div className="sound-time">
        {time.map(([label, value]) => (
          <div key={label}>
            <b>{String(value).padStart(2, "0")}</b>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <Link to="/shop" className="sound-btn">Buy Now!</Link>
    </section>
  )
}

export default Music