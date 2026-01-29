import './App.css'

// Components
import Accordian from "./components/accordion/accordian.jsx";
import RandomColorGenerator from "./components/random-color-generator/random-color-generators.jsx";
import StarRating from "./components/star-rating/star.jsx";
import ImageSlider from "./components/image-slider/image-slider.jsx";
import LoadMoreButton from "./components/load-more-button/load-more-button.jsx";
import TreeView from "./components/tree-view/tree-view.jsx";
import Menu from "./components/tree-view/data.js"
import QRCodeGenerator from './components/qr-code-generator/qr-code-generator.jsx';
import LightDarkModeToggle from './components/light-dark-mode/light-dark-mode-toggle.jsx';
import ScrollIndicator from './components/scroll-indicator/scroll-indicator.jsx';
import TabTester from './components/tabs/tab-test.jsx';
import ModalTester from './components/modal/modal-test.jsx';
import GithubProfileFinder from './components/github-profile-finder/github-profile-finder.jsx';
import Autocomplete from './components/autocomplete/autocomplete.jsx';
import TicTacToe from './components/tic-tac-toe/tic-tac-toe.jsx';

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
      {/* <TreeView menus={Menu} /> */}
      {/* <QRCodeGenerator /> */}
      {/* <LightDarkModeToggle /> */}
      {/* <ScrollIndicator url='https://dummyjson.com/products?limit=100' /> */}
      {/* <TabTester /> */}
      {/* <ModalTester /> */}
      {/* <GithubProfileFinder /> */}
      {/* <Autocomplete /> */}
      <TicTacToe />
    </div>
  )
}

export default App
