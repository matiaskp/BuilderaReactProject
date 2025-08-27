"use client";
import React,{useState,useEffect} from 'react'
import Navbar from "./components/Navbar"
import HeroSection from './components/HeroSection'
import SliderBottom from './components/SliderBottom'
import IframeHeader from './components/IframeHeader'
import MacroCRMIframe from './components/MacroCRMIframe'
import IframeHeaderTwo from './components/IframeHeaderTwo'
import SectionThree from './components/SectionThree'
import VideoSection from './components/VideoSection'
import FanReveal from './components/FanReveal'
import MotionImage from './components/MotionImage'
import WhoAreWe from './components/WhoAreWe'
import ContactUs from './components/ContactUs'
import { motion } from 'framer-motion';


const LoadingCircleSpinner = () => (
  <div className="container">
    <motion.div
      className="spinner"
      animate={{ rotate: 360 }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: 'linear',
      }}
    />
    <style>
      {`
        .container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          background-color: #fff; /* Opcional: pantalla negra */
          width:100%;
        }

        .spinner {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          border: 4px solid #444;
          border-top-color: rgb(27, 160, 27);
          will-change: transform;
        }
      `}
    </style>
  </div>
);


const Page = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Puedes cambiar este timeout por una carga real
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timeout);
  }, []);

  if (loading) return <LoadingCircleSpinner />;
  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <SliderBottom/>
      <IframeHeader/>
      <MacroCRMIframe/>
      <IframeHeaderTwo/>
      <SectionThree/>
      <VideoSection/>
      <FanReveal/>
      <MotionImage/>
      <WhoAreWe/>
      <ContactUs/>
    </div>
  )
}

export default Page