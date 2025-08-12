"use client";
import React, { useRef } from "react";
import { motion, useInView , Variants } from "framer-motion";

const images = [
  "/img/gauri2.jpg",
  "/img/gauri3.jpg",
  "/img/gaurixathi.jpg",
  "/img/gauri4.jpeg",

];

// Variants for alternating animations
const imageVariants = (index) => ({
  hidden: { opacity: 0, x: index % 2 === 0 ? -50 : 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
});

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.4 });

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.3 } },
  };

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
      transition={{ duration: 1 }}
      className="relative w-full h-screen flex flex-col items-center justify-center text-white overflow-hidden"
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/gauribackdrop.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl px-6 lg:px-20 text-center md:text-left">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={textVariants}
          className="flex flex-col md:flex-row items-center gap-8 mb-12"
        >
          <div className="w-44 h-44 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-accent">
            <img
              src="/img/idonthaveoption.png"
              alt="Gauri Paighan"
              className="object-cover w-full h-full"
            />
          </div>
          <div className="flex-1">
            <h1 className="text-4xl font-extrabold mb-4 text-accent">
              About Gauri Paighan
            </h1>
            <p className="text-lg text-gray-200 mb-3">
              Gauri Paighan is a genre-fluid indie artist whose music weaves
              emotion, storytelling, and sonic experimentation. Her work often
              explores themes of introspection and identity, creating a deep
              connection with her listeners.
            </p>
            <p className="text-base text-gray-300">
              A key collaborator is <span className="font-semibold">Atharva Acharya</span>, 
              a talented music producer and mixing engineer who has been instrumental 
              in shaping the sound of her EPs like <span className="italic">E.P.02</span>. 
              Their collaborative process blends Gauri's raw lyrical talent with 
              Atharva's intricate production, resulting in a unique and captivating 
              musical experience.
            </p>
          </div>
        </motion.div>

        {/* Animated Image Gallery */}
        <div className="flex justify-center gap-4 flex-wrap">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={imageVariants(index)}
              transition={{ delay: 0.6 + index * 0.3 }}
              className="w-32 h-32 md:w-40 md:h-40 rounded-lg overflow-hidden border-2 border-white/50 shadow-lg"
            >
              <img
                src={src}
                alt={`Gauri Paighan and Atharva Acharya ${index + 1}`}
                className="object-cover w-full h-full"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
