import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About'; 
import CivilPage from './components/CivilPage';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <Router>
      <div style={{ 
        minHeight: '100vh', 
        backgroundColor: darkMode ? '#0f172a' : '#ffffff', 
        transition: '0.3s',
        margin: 0,
        padding: 0 
      }}>
        {/* Navbar stays at the top for all pages */}
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        
        <Routes>
          {/* Home Route showing your 4 Infrastructure cards */}
          <Route path="/" element={<Hero darkMode={darkMode} />} />
          <Route path="/civil" element={<CivilPage darkMode={darkMode}/>}/>
          {/* About Route showing the new About page */}
          <Route path="/about" element={<About darkMode={darkMode} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;