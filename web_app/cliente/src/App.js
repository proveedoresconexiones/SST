import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ClientListPage from './pages/ClientListPage';
import ClientAddPage from './pages/ClientAddPage';
import ClientDetailPage from './pages/ClientDetailPage';
import VisitAddPage from './pages/VisitAddPage';
import VisitDetailPage from './pages/VisitDetailPage';
import AreaDetailPage from './pages/AreaDetailPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav>
          <Link to="/">Inicio</Link> | <Link to="/clients">Clientes</Link>
        </nav>
        <hr />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/clients" element={<ClientListPage />} />
            <Route path="/clients/add" element={<ClientAddPage />} />
            <Route path="/client/:id" element={<ClientDetailPage />} />
            <Route path="/client/:id/visits/add" element={<VisitAddPage />} />
            <Route path="/visits/:id" element={<VisitDetailPage />} />
            <Route path="/areas/:id" element={<AreaDetailPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
