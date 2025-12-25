import Header from './components/Header';
import Hero from './components/Hero';
import NFTSlider from './components/NFTSlider';
import Banner from './components/Banner';
import Footer from './components/Footer';
import './styles/global.scss';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <NFTSlider />
        <Banner />
      </main>
      <Footer />
    </>
  );
}

export default App;
