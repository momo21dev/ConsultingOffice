
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './components/HomePage'
import Services from './components/Services'
import Header from './components/Header'
import Employees from './components/Employees'
import ContactPage from './components/ContactPage'
import Footer from './components/Footer'

function App() {


  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/services' element={<Services />} />
          <Route path='/employees' element={<Employees />} />
          <Route path='/contact' element={<ContactPage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
