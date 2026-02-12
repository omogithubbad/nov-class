import React from 'react';
import './App.css';
import logo from './assets/react.svg';
import Navbar from './component/Navbar';
import Herosection from './component/Herosection';
import Howto from './component/Howto';

function App() {
  return (
    <div>
      <Navbar />
      <Herosection />
      <Howto />
    </div>
  );
}

export default App;
