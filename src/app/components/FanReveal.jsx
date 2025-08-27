"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const images = [
  "/images/ImageOne.jpg",
  "/images/ImageTwo.jpg",
  "/images/ImageThree.jpg",
  "/images/ImageFour.jpg",
];

const descriptions = [
  "<h1>Entrances</h1><p>Entrances with minimalist design and a cozy atmosphere.</p>",
  "<h1>Living Rooms</h1><p>Comfortable and bright living rooms for family gatherings.</p>",
  "<h1>Kitchens</h1><p>Modern kitchens equipped with the latest appliances.</p>",
  "<h1>Bedrooms</h1><p>Cozy bedrooms with calming colors.</p>",
];

const FanReveal = () => {
  const { ref, inView } = useInView({ triggerOnce: false });

  return (
    <div ref={ref} className="fanContainer perspective-[1000px] px-4">
      {images.map((src, index) => {
        const isEven = index % 2 === 0;

        return (
          <motion.div
            key={src}
            initial={{ rotateX: 90, opacity: 0, transformOrigin: "bottom center" }}
            animate={inView ? { rotateX: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: index * 0.3, ease: "easeOut" }}
            className={`flex flex-col md:flex-row ${
              !isEven ? "md:flex-row-reverse" : ""
            } items-center gap-6 md:gap-8 mb-10`}
          >
            <img
              src={src}
              alt={`Imagen ${index + 1}`}
              className="fanImages w-[90%] sm:w-[80%] md:w-[450px] max-w-full rounded-lg shadow-lg object-cover"
              style={{ minHeight: "250px",minWidth:'350px' }} // makes images taller on mobile
            />
            <div
              className={`fanRevealText flex-1 text-base sm:text-lg text-gray-700 ${
                isEven ? "text-left" : "text-right"
              }`}
              dangerouslySetInnerHTML={{ __html: descriptions[index] }}
            />
          </motion.div>
        );
      })}
    </div>
  );
};

export default FanReveal;
