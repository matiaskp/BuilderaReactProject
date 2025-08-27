"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const allImages = [
  "/images/image1.jpg",
  "/images/image2.jpg",
  "/images/image3.jpg",
  "/images/image4.jpg",
  "/images/image5.jpg",
  "/images/image6.jpg",
  "/images/image7.jpg",
  "/images/image8.jpg",
  "/images/image9.jpg",
];

const y = () => {
  const [visibleCount, setVisibleCount] = useState(4); // show 4 images initially
  const [selectedIndex, setSelectedIndex] = useState(null);

  const showMoreImages = () => {
    setVisibleCount((prev) => Math.min(prev + 4, allImages.length));
  };

  const prevImage = () => {
    setSelectedIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setSelectedIndex((prev) =>
      prev === allImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="p-4">
      {/* Grid of visible thumbnails */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {allImages.slice(0, visibleCount).map((src, idx) => (
          <motion.img
            key={idx}
            src={src}
            alt={`Thumbnail ${idx + 1}`}
            className="cursor-pointer w-full h-60 object-cover rounded-lg shadow-md hover:scale-105 transition-transform"
            onClick={() => setSelectedIndex(idx)}
            whileHover={{ scale: 1.05 }}
          />
        ))}
      </div>

      {/* "Three dots" load more button */}
      {visibleCount < allImages.length && (
        <div className="flex justify-center mt-4">
          <button
            onClick={showMoreImages}
            className="w-12 h-12 flex items-center justify-center text-2xl transition-colors rounded-none border border-green-500"
            style={{ color: "rgb(27,160,27)", backgroundColor: "white" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "white";
              e.currentTarget.style.backgroundColor = "rgb(27,160,27)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "rgb(27,160,27)";
              e.currentTarget.style.backgroundColor = "white";
            }}
          >
            ...
          </button>
        </div>
      )}

      {/* Modal / Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Background overlay */}
            <div
              className="absolute inset-0 pointer-events-auto"
              onClick={() => setSelectedIndex(null)}
            />

            {/* Image + Arrows + Dots */}
            <div className="relative flex items-center justify-center pointer-events-auto">
              {/* Left Arrow */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 text-white text-3xl md:text-5xl p-2 md:p-4 hover:bg-black/50 rounded-full z-10"
              >
                ‹
              </button>

              {/* Selected Image */}
              <motion.img
                key={allImages[selectedIndex]}
                src={allImages[selectedIndex]}
                alt={`Image ${selectedIndex + 1}`}
                className="max-h-[70vh] sm:max-h-[80vh] max-w-[90vw] rounded-lg shadow-lg object-cover"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
              />

              {/* Right Arrow */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 text-white text-3xl md:text-5xl p-2 md:p-4 hover:bg-black/50 rounded-full z-10"
              >
                ›
              </button>

              {/* Dot indicators */}
              <div className="absolute bottom-4 flex gap-2">
                {allImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedIndex(idx);
                    }}
                    className="w-3 h-3 md:w-4 md:h-4 rounded-none transition-colors border border-green-500"
                    style={{
                      color: "rgb(27,160,27)",
                      backgroundColor: idx === selectedIndex ? "rgb(27,160,27)" : "white",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "white";
                      e.currentTarget.style.backgroundColor = "rgb(27,160,27)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "rgb(27,160,27)";
                      e.currentTarget.style.backgroundColor = idx === selectedIndex ? "rgb(27,160,27)" : "white";
                    }}
                  >
                    &nbsp;
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default y;
