import Banner from './components/Banner';
import Footer from './components/Footer';
import Header from './components/Header';
import Main from './components/Main';
import NftSlider from './components/NftSlider';
import "./global.scss"

function App() {
  return (
    <div className="App">
      <Header />
      <Main />
      <NftSlider />
      <Banner />
      <Footer />
    </div>
  );
}

export default App;