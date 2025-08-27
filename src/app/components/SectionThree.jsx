"use client";
import React from "react";

const SectionThree = () => {
  return (
    <div className="SectionThree flex flex-col lg:flex-row items-center gap-6 px-4 lg:px-16 py-8">
      {/* Image */}
      <div className="flex-shrink-0 w-full lg:w-1/2">
        <img
          src="/images/ImageThree.jpg"
          alt="City Walk Dubai"
          className="w-full h-auto object-cover rounded-lg shadow-md"
        />
      </div>

      {/* Text */}
      <div className="w-full lg:w-1/2 text-base leading-relaxed text-gray-700">
        <p>
          City Walk Dubai is a modern residential community in Dubai’s Jumeirah
          area. The developer of this community is the well-known UAE
          construction company, Meraas. City Walk is an entertainment “town”
          inside a vast metropolis. A considerable number of restaurants, cafes
          and shops are concentrated here to form entire streets offering
          entertainment.
        </p>
        <p className="mt-4">
          A square has been built for entertainment events in City Walk. There
          are parks, fountains, playgrounds, swimming pools, promenades – and
          this is only a tiny part of what this community has. City Walk is also
          known as a tourist center and an area with amazing street art. Come
          and experience all this beauty for yourself.
        </p>
      </div>
    </div>
  );
};

export default SectionThree;
