import './App.css'

// Components
import Accordian from "./components/accordion/accordian.jsx";
import RandomColorGenerator from "./components/random-color-generator/random-color-generators.jsx";
import StarRating from "./components/star-rating/star.jsx";

function App() {
  return (
    <div>
      {/* <Accordian /> */}
      {/* <RandomColorGenerator /> */}
      <StarRating numStars={5} />
    </div>
  )
}

export default App
