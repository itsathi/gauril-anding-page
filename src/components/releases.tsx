"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const icons = {
  spotify: "https://upload.wikimedia.org/wikipedia/commons/8/84/Spotify_icon.svg",
  applemusic: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Apple_Music_icon.svg",
  itunes: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
  bandcamp: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Bandcamp-button-circle-whitecolor.svg",
};

const allowedPlatforms = ["spotify", "applemusic", "bandcamp", "itunes"];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100 },
  },
};

function Releases() {
  const [releaseLinks, setReleaseLinks] = useState<Record<string, string>>({});

  useEffect(() => {
    async function fetchLinks() {
      const res = await fetch("/api/links");
      if (res.ok) {
        const data = await res.json();
        setReleaseLinks(data);
      }
    }
    fetchLinks();
  }, []);

  return (
    <div className="text-white px-6 py-10 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 border-b border-gray-700 pb-2">
        Quick Links to Latest Release
      </h2>

      <div className="space-y-6">
        <div className="rounded-t-4xl bg-white/3 shadow-2xs hover:shadow-lg transition">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col"
          >
            {Object.entries(releaseLinks)
              .filter(([platform]) => allowedPlatforms.includes(platform))
              .map(([platform, url]) => (
                <motion.a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={itemVariants}
                  className="flex items-center gap-2 p-8 text-sm hover:text-blue-400 hover:bg-white/10 border-1 border-white/5"
                >
                  <img
                    src={icons[platform as keyof typeof icons]}
                    alt={`${platform} logo`}
                    className="w-5 h-5"
                  />
                  {platform.charAt(0).toUpperCase() + platform.slice(1)}
                </motion.a>
              ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Releases;
