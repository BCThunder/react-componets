import './App.css'

// Components
import Accordian from "./components/accordion/accordian.jsx";
import RandomColorGenerator from "./components/random-color-generator/random-color-generators.jsx";
import StarRating from "./components/star-rating/star.jsx";
import ImageSlider from "./components/image-slider/image-slider.jsx";
import LoadMoreButton from "./components/load-more-button/load-more-button.jsx";
import TreeView from "./components/tree-view/tree-view.jsx";
import Menu from "./components/tree-view/data.js"

function App() {
  return (
    <div>
      {/* <Accordian /> */}
      {/* <RandomColorGenerator /> */}
      {/* <StarRating numStars={5} /> */}
      {/* <ImageSlider
        url="https://picsum.photos/v2/list"
        limit={"5"}
        page={"1"}
      /> */}
      {/* <LoadMoreButton /> */}
      <TreeView menus={Menu} />
    </div>
  )
}

export default App
