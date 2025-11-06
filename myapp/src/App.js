import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Trusted from "./components/Trusted/Trusted";
import WhyCompliance from "./components/WhyCompliance/WhyCompliance";
import Footer from "./components/Footer/Footer";
import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Trusted />
              <WhyCompliance />
            </>
          }
        />
        <Route
          path="/about"
          element={<div className="page"><h2>About Us</h2></div>}
        />
        <Route
          path="/services"
          element={<div className="page"><h2>Our Services</h2></div>}
        />
        <Route
          path="/pricing"
          element={<div className="page"><h2>Pricing</h2></div>}
        />
        <Route
          path="/faq"
          element={<div className="page"><h2>FAQ</h2></div>}
        />
        <Route
          path="/contact"
          element={<div className="page"><h2>Contact Us</h2></div>}
        />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
