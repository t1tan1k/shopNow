import Arrival from "../product/Arrival"
import Categories from "../product/Categories"
import FREE from "../product/Free"
import Iphone from "../product/Iphone"
import Month from "../product/Month"
import OurProducts from "../product/OurProducts"
import Today from "../product/Today"
import Music from "./Music"

function Home() {
  return (
    <div>
      <Iphone/>
      <Today/>
      <Categories/>
      <Month/>
      <Music/>
      <OurProducts/>
      <Arrival/>
      <FREE/>
    </div>
  )
}

export default Home
