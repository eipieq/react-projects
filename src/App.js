import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import RockPaperScissors from './pages/RockPaperScissors';
import Projects from './pages/Projects';

import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Projects />} />
          <Route path="/rockpaperscissors" element={<RockPaperScissors />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App;