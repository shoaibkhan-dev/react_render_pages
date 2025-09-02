import { useState } from 'react'
import './App.css'
import Header from './components/Header/Header';
import Home from './components/Home/HOME';
import About from './components/About/About';
import Services from './components/Services/Services';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';



function App(){
  const [currentPage, setCurrentPage] = useState("home")

  return (
    <>
    <Header setCurrentPage={setCurrentPage}/>
      <div className='app-content'>
        {currentPage === "home" && <Home />}
        {currentPage === "about" && <About />}
        {currentPage === "services" && <Services />}
        {currentPage === "contact" && <Contact />}
      </div>

      <div className='footer'>
        <Footer />
      </div>
    
    </>
  )
}

export default App


