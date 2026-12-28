import "./FREE.scss"

const services = [
  ["truck", "Free and fast delivery", "Free delivery for all orders over $140"],
  ["headset", "24/7 customer service", "Friendly 24/7 customer support"],
  ["shield-check", "Money back guarantee", "We return money within 30 days"],
]

function FREE() {
  return (
    <section className="perks">
      {services.map(([icon, title, text]) => (
        <div className="perks-item" key={title}>
          <i className={`bi bi-${icon}`}></i>
          <h6>{title}</h6>
          <p>{text}</p>
        </div>
      ))}
    </section>
  )
}

export default FREE