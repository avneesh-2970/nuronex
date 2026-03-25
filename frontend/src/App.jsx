


import './App.css'
import { Home } from './pages/home.jsx'
import { Services } from './pages/services.jsx'
import { Routes, Route } from 'react-router-dom'
import { Navbar } from './components/navbar.jsx'
import { Footer } from './components/footer.jsx'
import { Contact } from './pages/contact.jsx'
import { About } from './pages/about.jsx'

function App() {
  return (
    <>
    <Navbar />
  
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      {/* <Route path="/blog" element={<div className="p-8">Blog Page</div>} /> */}
      <Route path="/contact" element={<Contact />} />
    </Routes>


    <Footer/>
      </>
  )
}

export default App
