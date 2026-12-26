import "./Contact.scss"
import { Link } from "react-router-dom"

function Contact() {
  return (
    <div className="contact">
      <div className="contact-span">
        <Link to="/"><span>Home</span></Link>
        <span>/</span>
        <p>Cantact</p>
      </div>

      <div className="contact-1">
        <div className="contact-left">
            <div className="left-1">
                <i className="bi bi-telephone"></i>
                <h3>Call To Us</h3>
            </div>
            <p>We are available 24/7, 7 days a week.</p>
            <span>Phone: +8801611112222</span>

            <h6></h6>

            <div className="left-1">
                <i className="bi bi-envelope"></i>
                <h3>Call To Us</h3>
            </div>
            <p>Fill out our form and we will contact you within 24 hours.</p>
            <p>Emails: customer@exclusive.com</p>
            <span>Emails: support@exclusive.com</span>
        </div>

        <div className="contact-right">
            <div className="right-1">
                <input type="text" placeholder="Your Name *"/>
                <input type="email" placeholder="Your Email *"/>
                <input type="phone" placeholder="Your Phone *"/>
            </div>

            <div className="right-2">
                <textarea placeholder="Your Massage"></textarea>
            </div>

            <div className="right-3">
                <button>Send Massage</button>
            </div>
        </div>

      </div>


    </div>
  )
}

export default Contact
