import { useState } from 'react'
import AboutContact from './components/AboutContact';
import './index.css'
import Header from "./components/Header";
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import BrickGrid from './components/BrickGrid';
import Title from "./components/Title"
import Pyramid from "./components/Pyramid"
import Header2 from './components/Header2';
import BentoBox from './components/BentoBox';
import SparkTrail from './components/SparkTrail';

const App = () => {
  return (
    <>
    <SparkTrail />
    <Navbar />      
    <Header />
    <Header2 />
   {/* <BrickGrid/>*/}
    <BentoBox />
    <AboutContact />
    
    <Footer />
    </>
  );
}


export default App;
