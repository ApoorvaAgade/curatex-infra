import React from 'react';

const ServiceCard = ({ title, sub, img }) => {
  return (
    <div className="group relative overflow-hidden rounded-[60px] cursor-pointer h-full shadow-2xl transition-all duration-500 hover:scale-[1.02]">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={img} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        {/* The design uses a dark overlay to make white/gold text pop */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-70 transition-opacity" />
      </div>

      {/* Text Content - Positioned in the center as per design */}
      <div className="relative h-full flex flex-col justify-center items-center text-center p-6 z-10">
        <h3 className="text-white text-3xl font-extrabold tracking-tight drop-shadow-md">
          {title}
        </h3>
        <p className="text-yellow-400 font-bold tracking-[0.25em] text-[10px] mt-2 uppercase drop-shadow-sm">
          {sub}
        </p>
        
        {/* Hover decorative element */}
        <div className="w-0 h-1 bg-brandGold mt-6 transition-all duration-500 group-hover:w-16 rounded-full" />
      </div>
    </div>
  );
};

export default ServiceCard;