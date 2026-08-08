import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import MainPage from './pages/MainPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-background text-textMain">
        <Header />
        <main className="flex-grow flex flex-col p-4">
          <Routes>
            <Route path="/" element={<MainPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
