import React from 'react';
import { HashRouter,Routes,Route } from 'react-router-dom';
import Home from './components/Home';
import Perfume from './components/Perfume';
import Contact from './components/Contact';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/perfume" element={<Perfume />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </HashRouter>
  );
}

export default App;