"use client";
import React, { useState, useRef } from 'react';
import { IoPlayCircleOutline } from 'react-icons/io5';
import { IoCloseSharp } from 'react-icons/io5';

const VideoSection = () => {
  const [showVideo, setShowVideo] = useState(false);
  const buttonRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = buttonRef.current;
    const rect = el.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -15;
    const rotateY = ((x - centerX) / centerX) * 15;

    el.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.1)`;
  };

  const handleMouseLeave = () => {
    const el = buttonRef.current;
    el.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
  };

  return (
    <div className="videoDiv">
      {!showVideo ? (
        <button
          ref={buttonRef}
          className="videoButton"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={() => setShowVideo(true)}
        >
          <IoPlayCircleOutline className="playIcon" size={160} />
        </button>
      ) : (
        <div className="videoContainer">
          <button className="closeButton" onClick={() => setShowVideo(false)}>
            <IoCloseSharp size={30} />
          </button>
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ" // Pon tu video aquí
            title="YouTube video"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>
      )}
    </div>
  );
};

export default VideoSection;
