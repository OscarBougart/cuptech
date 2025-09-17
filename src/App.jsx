import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './index.css'
import Header from "./components/Header";
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import BrickGrid from './components/BrickGrid';

const App = () => {
  return (
    <>
     {/*} <Navbar />*/}
 
      <BrickGrid />
    {/*}  <Footer />*/}
    </>
  );
}


export default App;
