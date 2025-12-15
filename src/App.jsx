import { useEffect } from 'react';
import Aos from 'aos';
import 'aos/dist/aos.css';
import './App.css'
import Header from './component/Header'
import Services from './component/Services'
import Beauty from './component/Beauty'
import TopPick from './component/TopPick';
import FashionAndStyle from './component/FashionAndStyle';
import BeautyDetail from './component/BeautyDetail';
import Trending from './component/Trending';
import Subscribe from './component/Subscribe';
import Footer from './component/Footer';

function App() {
  useEffect(() => {
    Aos.init({
      duration: 1000
    }, [])
  })
  return (
    <>
      <Header />
      <Services />
      <Beauty />
      <TopPick />
      <FashionAndStyle />
      <BeautyDetail />
      <Trending />
      <Subscribe />
      <Footer />
    </>
  )
}

export default App
