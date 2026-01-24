import './App.css'

// Components
import Accordian from "./components/accordion/accordian.jsx";
import RandomColorGenerator from "./components/random-color-generator/random-color-generators.jsx";
import StarRating from "./components/star-rating/star.jsx";
import ImageSlider from "./components/image-slider/image-slider.jsx";

function App() {
  return (
    <div>
      {/* <Accordian /> */}
      {/* <RandomColorGenerator /> */}
      {/* <StarRating numStars={5} /> */}
      <ImageSlider
        url="https://picsum.photos/v2/list"
        limit={"5"}
        page={"1"}
      />
    </div>
  )
}

export default App
