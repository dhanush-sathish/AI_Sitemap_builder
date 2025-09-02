import React from 'react'
import GeneratorPage from './pages/GeneratorPage';
import HomePage from './pages/HomePage';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='generate' element={<GeneratorPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App