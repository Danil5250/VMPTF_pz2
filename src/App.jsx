import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Task2 from './task2/task2'
import Task3 from './task3/Task3';

function App() {

  return (
    <BrowserRouter>
        <Routes>
          <Route path="/t2" element={<Task2 />} />
          <Route path="/t3" element={<Task3 />} />
        </Routes>
    </BrowserRouter>

  )
}

export default App
