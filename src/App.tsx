import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Game from './pages/Game';
import Result from './pages/Result';
import EnvTest from './components/EnvTest';

function App() {
  return (
    <div>
      <EnvTest />
      <Router>
        <Routes>
          {/* 游戏大厅 */}
          <Route path="/" element={<Home />} />
          {/* 游戏页面 */}
          <Route path="/game/:id" element={<Game />} />
          {/* 汤底页面 */}
          <Route path="/result/:id" element={<Result />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;