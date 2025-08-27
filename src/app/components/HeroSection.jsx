"use client";
import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css'; // requires a loader

const HeroSection = () => (
  <Carousel
    showThumbs={false}
    autoPlay
    infiniteLoop
    showStatus={false}
    interval={3000}
    transitionTime={500}
    showArrows={true} //since we are adding window sice managment we could make arrows dissapear for smaller screens
    swipeable
    emulateTouch
  >
    <div className='carrouselDiv'>
      <div className='floatCarrousel'>
      <div className='floatCarrouselOne'>
        <h1>CITY WALK</h1>
        <p>urban life has a new direction</p>
      </div>
      <ul className='carrouselUl'>
        <li>Gated courtyard</li>
        <li className='liColor'>Essentials nearby</li>
        <li>Security</li>
      </ul>
    </div>
      <img src="/images/ImageOne.jpg" />
    </div>
    <div className='carrouselDiv'>
      <div className='floatCarrousel'>
      <div className='floatCarrouselOne'>
        <h1>CITY WALK</h1>
        <p>urban life has a new direction</p>
      </div>
      <ul className='carrouselUl'>
        <li>Gated courtyard</li>
        <li className='liColor'>Essentials nearby</li>
        <li>Security</li>
      </ul>
    </div>
      <img src="/images/ImageTwo.jpg" />
    </div>
  </Carousel>
);

export default HeroSection;
