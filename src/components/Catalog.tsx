"use client";

import React, { useEffect, useState } from "react";
import { motion,Variant } from "framer-motion";

interface Track {
  id: string;
  name: string;
  external_urls: { spotify: string };
  album: {
    images: { url: string }[];
  };
}

// Variants for the parent container of the track list
const catalogContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

// Variants for each individual track card
const trackItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
    },
  },
};

export default function Catalog() {
  const [tracks, setTracks] = useState<Track[]>([]);

  useEffect(() => {
    fetch("/api")
      .then((res) => res.json())
      .then((data) => {
        setTracks(data.tracks?.slice(0, 6) || []);
      });
  }, []);

  return (
    <div className="mt-10 w-full max-w-5xl mx-auto px-4">
      <h2 className="text-3xl font-semibold text-white mb-6">Catalog</h2>

      <motion.div
        className="flex flex-col gap-4"
        variants={catalogContainerVariants}
        initial="hidden"
        animate="visible"
      >
        {tracks.map((track) => (
          <motion.div
            key={track.id}
            variants={trackItemVariants}
            onClick={() => window.open(track.external_urls.spotify, "_blank")}
            className="group flex items-center justify-between w-full p-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition duration-200 ease-in-out cursor-pointer shadow-lg"
          >
            {/* Left: Image + Name */}
            <div className="flex items-center gap-4">
              <img
                src={track.album.images[0]?.url}
                alt={track.name}
                className="w-16 h-16 rounded-md object-cover"
              />
              <div className="max-w-xs md:max-w-md">
                <h3 className="text-white text-lg font-medium truncate">
                  {track.name}
                </h3>
              </div>
            </div>

            {/* Right: Play Button */}
            <div>
              <button
                onClick={(e) => {
                  e.stopPropagation(); // prevent card click
                  window.open(track.external_urls.spotify, "_blank");
                }}
                className="text-sm font-semibold bg-white text-black px-5 py-1.5 rounded-full hover:bg-gray-200 transition"
              >
                Play
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}