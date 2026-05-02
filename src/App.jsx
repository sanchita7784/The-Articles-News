import { useState, useEffect } from 'react';
import './App.css';
import NavbarWithSidebar from './Components/Navbar';
import NewsSection from './Components/Home';
import Signup from './Login-and-Signup/Signup';
import Loader from './Components/Loader';
import LoginForm from './Login-and-Signup/Login'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TopNewsSection from './News/NewsHome';
import CricketWidget from './Sports/CricketWidgets';
import BusinessNewsSection from './Business/BusinessNewsSection';
import TechnologyNews from './Innovation/InnovationHome';
import Rashiphal from './Astrology/RashiPhal';
import Art from './Art/Art';
import LatestVideosSection from './Videos/VideoHome';
function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate data fetching for NewsSection
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // 2-second delay for demo
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <>
        <BrowserRouter>
        <NavbarWithSidebar />
         <Routes>
          <Route path='/' element={<NewsSection/>}/>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/login' element={<LoginForm/>}/>
          <Route path='/news' element={<TopNewsSection/>}/>
          <Route path='/sports' element={<CricketWidget/>}/>
          <Route path='/business' element={<BusinessNewsSection/>}/>
          <Route path='/innovation' element={<TechnologyNews/>}/>
          <Route path='/rashiphal' element={<Rashiphal/>}/>
          <Route path='/art' element={<Art/>}/>
          <Route path='/video' element={<LatestVideosSection/>}/>
         </Routes>
        </BrowserRouter>
        </>
      )}
    </>
  );
}

export default App;