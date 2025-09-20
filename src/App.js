import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from './components/common/Header';
import MediaList from './components/media/MediaList';
import GeneroList from './components/generos/GeneroList';
import DirectorList from './components/directores/DirectorList';
import ProductoraList from './components/productoras/ProductoraList';
import TipoList from './components/tipos/TipoList';
import './App.css';
import Home from './components/home/Home';

function App() {

  return (
    <Router>
      <Header />
      <div style={{ marginTop: "90px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/media" element={<MediaList />} />
          <Route path="/generos" element={<GeneroList />} />
          <Route path="/directores" element={<DirectorList />} />          
          <Route path="/productoras" element={<ProductoraList />} />
          <Route path="/tipos" element={<TipoList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;