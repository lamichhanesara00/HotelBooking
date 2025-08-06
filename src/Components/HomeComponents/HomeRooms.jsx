import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const RoomCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const rooms = [
    {
      id: 1,
      name: "Standard Room (Single/Double)",
      guests: 2,
      size: "35 Feets Size",
      price: 150,
      image: "room1.jpg",
    },
    {
      id: 2,
      name: "Deluxe Room",
      guests: 2,
      size: "42 Feets Size",
      price: 200,
      image: "room2.jpg",
    },
    {
      id: 3,
      name: "Superior Room",
      guests: 2,
      size: "50 Feets Size",
      price: 350,
      image: "room3.jpg",
    },
    {
      id: 4,
      name: "Suite (Junior Suite / Executive Suite)",
      guests: 4,
      size: "55 Feets Size",
      price: 400,
      image: "room4.jpg",
    },
    {
      id: 5,
      name: "Luxury Suite / Presidential Suite",
      guests: 4,
      size: "60 Feets Size",
      price: 475,
      image: "room5.jpg",
    },
    {
      id: 6,
      name: "Connecting / Family Room",
      guests: 5,
      size: "65 Feets Size",
      price: 600,
      image: "room6.jpg",
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.max(1, rooms.length - 2));
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) =>
        (prev - 1 + Math.max(1, rooms.length - 2)) %
        Math.max(1, rooms.length - 2)
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16">
      {/* Header */}
      <div className="text-center mb-16">
        <p className="text-sm tracking-[0.2em] text-amber-600 uppercase mb-4 font-light">
          ROOMS & SUITES
        </p>
        <h1 className="text-5xl font-light text-gray-900 tracking-wide">
          Our Rooms
        </h1>
      </div>

      {/* Carousel Container */}
      <div className="relative max-w-7xl mx-auto px-8">
        <div className="overflow-hidden">
          <motion.div
            className="flex gap-8"
            animate={{ x: -currentIndex * (400 + 32) }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {rooms.map((room, index) => (
              <motion.div
                key={room.id}
                className="relative min-w-[400px] h-[500px] cursor-pointer group"
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                {/* Room Image */}
                <div className="relative w-full h-full overflow-hidden rounded-lg shadow-xl">
                  <motion.img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />

                  {/* Dark Overlay */}
                  <motion.div
                    className="absolute inset-0 bg-black bg-opacity-20"
                    initial={{ opacity: 0.3 }}
                    whileHover={{ opacity: 0.5 }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Bottom Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <motion.div
                      initial={{ y: 0 }}
                      whileHover={{ y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="text-2xl font-light mb-3 tracking-wide">
                        {room.name}
                      </h3>
                      <div className="flex items-center gap-6 text-sm opacity-90">
                        <span>{room.guests} Guests</span>
                        <span>{room.size}</span>
                      </div>
                    </motion.div>
                  </div>

                  {/* Hover Overlay */}
                  <AnimatePresence>
                    {hoveredIndex === index && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent flex flex-col justify-center items-center text-white"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                      >
                        <motion.div
                          className="text-center"
                          initial={{ y: 30, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: 30, opacity: 0 }}
                          transition={{ duration: 0.4, delay: 0.1 }}
                        >
                          <p className="text-sm opacity-80 mb-2 tracking-wider">
                            from
                          </p>
                          <div className="text-6xl font-light mb-8 tracking-wide">
                            ${room.price}
                          </div>
                          <motion.button
                            className="px-8 py-3 border border-white/50 text-sm tracking-[0.15em] uppercase hover:bg-white hover:text-black transition-all duration-300"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            VIEW DETAILS
                          </motion.button>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Navigation Buttons */}
        <motion.button
          onClick={prevSlide}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 rounded-l-full bg-[#AB8865] text-white shadow-lg  flex items-center justify-center z-10"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          <ChevronLeft size={20} />
        </motion.button>

        <motion.button
          onClick={nextSlide}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 rounded-r-full bg-[#AB8865] text-white shadow-lg  flex items-center justify-center z-10"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          <ChevronRight size={20} />
        </motion.button>
      </div>
      <div className="flex items-center justify-center mt-6">
        <Link to="/rooms">
          <button className="flex items-center gap-3 justify-between">
            <span className="text-xl">View All rooms</span>
            <ArrowRight />
          </button>
        </Link>
      </div>
    </div>
  );
};

export default RoomCarousel;
