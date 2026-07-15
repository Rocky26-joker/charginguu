import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './HomePage.jsx'
import RegisterPage from './RegisterPage.jsx'
import NavBar from './navBar.jsx'
//import { Contact } from 'lucide-react'
import Contact from './Contact.jsx'
import FindStation from './FindStation.jsx'
import Footer from './Footer.jsx'



function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/FindStation" element={<FindStation />} />
      </Routes>
      <Footer />

    </BrowserRouter>
  )
}

export default App
