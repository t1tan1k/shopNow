import FREE from "../product/Free"
import photo from "../assets/images/portrait-two-african-females-holding-shopping-bags-while-reacting-something-their-smartphone 1.png"
import "../ui.scss"

const stats = [["10.5k", "Sellers"], ["33k", "Monthly sales"], ["45.5k", "Customers"], ["25k", "Annual sales"]]

function About() {
  return (
    <>
      <div className="ui">
        <h2>Our Story</h2>
        <p>Launched in 2015, Exclusive is an online marketplace with a wide range of products.</p>
        <div className="ui-grid">
          {stats.map(([number, label]) => (
            <div className="ui-box" key={label}><h3>{number}</h3><p>{label}</p></div>
          ))}
        </div>
        <img src={photo} alt="Кардарлар" />
      </div>
      <FREE />
    </>
  )
}

export default About