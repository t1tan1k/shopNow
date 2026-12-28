import { useState } from "react"
import "../ui.scss"

function Contact() {
  const [sent, setSent] = useState(false)

  function submit(e) {
    e.preventDefault()
    e.target.reset()
    setSent(true)
  }

  return (
    <div className="ui ui-auth">
      <form className="ui-box" onSubmit={submit}>
        <h2>Contact</h2>
        <p>+8801611112222 · support@exclusive.com</p>
        <input placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <input placeholder="Your Message" required />
        <button className="ui-btn">Send Message</button>
        {sent && <p>Форма толтурулду (демо: билдирүү жөнөтүлбөйт)</p>}
      </form>
    </div>
  )
}

export default Contact