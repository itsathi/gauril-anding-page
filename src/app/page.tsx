"use client";
import React, { useState } from "react";
import Releases from "@/components/releases";
import Catalog from "@/components/Catalog";
import Footer from "@/components/footer";
import About from "@/components/about";
import YouTube from "@/components/youtube";
import { TypewriterEffect } from "@/components/ui/typewriter-effect";
import { easeInOut, motion, LayoutGroup, anticipate } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState<"releases" | "catalog">(
    "releases"
  );

  const words1 = [
    { text: "G" },
    { text: "a" },
    { text: "u" },
    { text: "r" },
    { text: "i" },
  ];
  const words2 = [
    { text: "P" },
    { text: "a" },
    { text: "i" },
    { text: "g" },
    { text: "h" },
    { text: "a" },
    { text: "n" },
  ];

  // Scroll detection for About section
  const { ref: aboutRef, inView: aboutInView } = useInView({
    threshold: 0.5,
    triggerOnce: false,
  });

  const content = sidebarOpen === "releases" ? <Releases /> : <Catalog />;

  return (
    
    <div
      className="min-h-screen flex flex-col items-center pt-3"
      style={{
        backgroundImage: `
          linear-gradient(
            rgba(10, 10, 10, 0.7),
            rgba(10, 10, 10, 0.7)
          ),
          url('https://f4.bcbits.com/img/a0617528025_10.jpg')
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Main Content Wrapper */}
      <motion.div
        initial={{ scale: 0, rotateX: 90, opacity: 0, originY: 0 }}
        animate={{ scale: 1, rotateX: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "backOut", type: "tween" }}
        className="flex flex-col w-full max-w-4xl text-white p-7 sm:p-7 rounded-4xl shadow-lg flex-grow bg-[#181818]/90"
      >
        {/* Header */}
        <motion.div
          className="relative flex flex-col items-center mb-8 rounded-4xl w-full overflow-hidden"
          style={{
            backgroundImage: `url('/img/gauriblack&white.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#181818]/60 to-[#181818]/90 z-0" />
          <div className="relative z-10 w-full flex flex-col items-center">
            <div className="border size-fit border-white/10 p-1.5 rounded-t-4xl w-full bg-[#1E252D]/20 backdrop-blur-sm">
              <div className="flex flex-row items-center justify-center p-2 text-white">
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: "auto", opacity: 1 }}
                  transition={{ duration: 0.5,  }}
                  className="bg-[#1E252D] rounded-4xl p-2 items-center w-fit text-center"
                >
                  <TypewriterEffect words={words1} />
                </motion.div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ rotate: 360, scale: 1 }}
                  transition={{ duration: 0.5, ease:anticipate }}
                >
                  <img
                    src="/img/aboutcover.jpeg"
                    alt="profile"
                    width={80}
                    height={80}
                    className="w-16 h-16 object-cover mx-2 rounded-full border-2 border-white/40"
                  />
                </motion.div>
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: "auto", opacity: 1 }}
                  transition={{ duration: 0.5,  }}
                  className="bg-[#1E252D] rounded-4xl p-2 items-center w-fit text-center"
                >
                  <TypewriterEffect words={words2} />
                </motion.div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex flex-col items-center p-4 gap-3 border border-white/20 w-full rounded-b-4xl bg-[#152351]/25">
              <div className="flex flex-row relative bg-[#2E0933] items-start justify-center space-x-2 rounded-4xl">
                <LayoutGroup>
                  {["releases", "catalog"].map((tab) => {
                    const isActive = sidebarOpen === tab;
                    return (
                      <div key={tab} className="relative">
                        {isActive && (
                          <motion.div
                            layoutId="tabHighlight"
                            className="absolute inset-0 rounded-3xl bg-[#320659]"
                            transition={{
                              type: "spring",
                              stiffness: 400,
                              damping: 30,
                            }}
                          />
                        )}
                        <button
                          className={`relative z-10 px-4 py-2 rounded-md font-medium transition-colors duration-300 ${
                            isActive
                              ? "text-[#C51111]/50 font-bold"
                              : "text-white hover:bg-[#2A2A2A]"
                          }`}
                          onClick={() =>
                            setSidebarOpen(tab as "releases" | "catalog")
                          }
                        >
                          {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                      </div>
                    );
                  })}
                </LayoutGroup>
              </div>

              <div
                className={`w-full p-4 rounded-b-4xl items-start transition-colors duration-300 ${
                  sidebarOpen === "catalog"
                    ? "bg-[#0B5B09]/10"
                    : "bg-[#64389A]/14"
                }`}
              >
                {content}
              </div>
            </div>
          </div>
        </motion.div>

        {/* YouTube Section */}
        <div className="w-full">
          <YouTube />
        </div>
      </motion.div>

   {/* Full-screen About Section */}
<motion.section
  ref={aboutRef}
  layout
  initial={{ opacity: 0, y: 50 }}
  animate={
    aboutInView
      ? {
          opacity: 1,
          y: 0,
          borderRadius: 0,
          width: "100vw",
          minHeight: "100vh", // Full screen height
        }
      : {
          opacity: 0,
          y: 50,
          borderRadius: "2rem",
          width: "100%",
          minHeight: "auto",
        }
  }
  transition={{
    duration: 0.8,
    ease: "easeInOut",
    borderRadius: { type: "spring", stiffness: 120, damping: 20 },
  }}
  className={`bg-[#181818] text-white overflow-hidden ${
    aboutInView ? "" : "mx-auto"
  }`}
>

  <div className="w-full">
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={aboutInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
    transition={{ duration: 0.6, delay: 0.2 }}
    className="flex flex-col justify-center items-center h-full"
  >
    <About />
  </motion.div>

  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={aboutInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
    transition={{ duration: 0.6, delay: 0.4 }}
  >
    <Footer />
  </motion.div>
  </div>
</motion.section>

    </div>
  );
}
