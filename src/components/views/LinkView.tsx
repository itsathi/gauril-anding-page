"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";

const brands = ["spotify", "applemusic", "bandcamp", "itunes", "youtube"];

const containerVariants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const AdminPanel = () => {
  const [links, setLinks] = useState<Record<string, string>>({});
  const [loadingBrand, setLoadingBrand] = useState<string | null>(null);

  useEffect(() => {
    async function fetchAllLinks() {
      const fetchedLinks: Record<string, string> = {};
      for (const brand of brands) {
        try {
          const res = await fetch(`/api/links/${brand}`);
          if (res.ok) {
            const data = await res.json();
            fetchedLinks[brand] = data[brand] || "";
          } else {
            fetchedLinks[brand] = "";
          }
        } catch {
          fetchedLinks[brand] = "";
        }
      }
      setLinks(fetchedLinks);
    }
    fetchAllLinks();
  }, []);

  async function updateLink(brand: string) {
    setLoadingBrand(brand);
    try {
      const res = await fetch(`/api/links/${brand}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: links[brand] }),
      });
      if (!res.ok) {
        alert(`Failed to update ${brand}`);
      }
    } catch {
      alert(`Error updating ${brand}`);
    } finally {
      setLoadingBrand(null);
    }
  }

  return (
    <motion.div
      className="w-full mx-auto p-6 sm:p-8 md:p-10 bg-gray-950 text-white rounded-2xl shadow-2xl my-8 sm:my-12 border border-gray-800"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <h2 className="text-3xl sm:text-4xl font-extrabold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
        Admin Panel
      </h2>
      <AnimatePresence>
        {brands.map((brand) => (
          <motion.div
            key={brand}
            variants={itemVariants}
            className="mb-6 bg-gray-900 p-4 rounded-xl flex flex-col gap-3 shadow-md"
          >
            <label className="block text-sm font-medium capitalize text-gray-300">
              {brand} URL
            </label>
            <motion.input
              type="text"
              value={links[brand] || ""}
              onChange={(e) =>
                setLinks((prev) => ({ ...prev, [brand]: e.target.value }))
              }
              whileFocus={{ scale: 1.01 }}
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
              placeholder={`Enter ${brand} URL`}
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => updateLink(brand)}
              disabled={loadingBrand === brand}
              className="mt-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-lg font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-white shadow-lg"
            >
              {loadingBrand === brand ? (
                <>
                  <Loader2 className="animate-spin h-5 w-5" />
                  Saving...
                </>
              ) : (
                "Save Link"
              )}
            </motion.button>
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default AdminPanel;