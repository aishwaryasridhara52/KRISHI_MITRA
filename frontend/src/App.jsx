import React from 'react'
import { Routes, Route } from 'react-router-dom'
import ScrollReset from './components/common/ScrollReset'  // Add this import
import Home from './pages/Home'
import About from './pages/About'
import Login from './pages/Login'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Register from './pages/Register'
import Main from './pages/Main'
import Crop from './pages/Crop'
import Marketplace from './pages/Marketplace'
import Scheme from './pages/Scheme'
import Weather from './pages/Weather'
import CommunityForum from './pages/CommunityForum'
import SupplyChain from './pages/SupplyChain'
import SustainableFarming from './pages/SustainableFarming'
import FinancialSupport from './pages/FinancialSupport'
import Equipments from './pages/Equipments'
import FarmerGames from './pages/FarmerGames'
import Terms from './pages/Terms-and-service'
import Blog from './pages/Blog'
import FAQ from './pages/FAQ'
import ForgotPassword from './pages/ForgotPassword'
import Chat from './pages/Chat'
import Checkout from './pages/Checkout'
import Privacy from './pages/Privacy'

function App() {
  return (
    <>
      <ScrollReset />  {/* Add this component */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<Register />} />
        <Route path="/main" element={<Main />} />
        <Route path="/crop" element={<Crop />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/scheme" element={<Scheme />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/communityforum" element={<CommunityForum />} />
        <Route path="/supply-chain" element={<SupplyChain />} />
        <Route path="/sustainable-farming" element={<SustainableFarming />} />
        <Route path="/financial-support" element={<FinancialSupport />} />
        <Route path="/equipments" element={<Equipments />} />
        <Route path="/farmer-games" element={<FarmerGames />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/forgotpassword" element={<ForgotPassword />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </>
  )
}

export default App