"use client";

import { useEffect, useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { useRouter } from "next/navigation";
import WebVisits from "@/components/views/WebVisits";
import ContentView from "@/components/views/ContentView";
import AnalyticsCatalog from "@/components/views/AnalyticsCatalog";
import AnalyticsRelease from "@/components/views/AnalyticsRelease";
import LinkView from "@/components/views/LinkView";
import { motion, AnimatePresence } from "framer-motion";

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

const mainContentVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeInOut" } },
};

export default function DashboardPage() {
  const [selectedView, setSelectedView] = useState<string>("release");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("admin/login");
    }
  }, [router]);

  const handleSelectView = (view: string) => {
    setSelectedView(view);
  };

  const renderView = () => {
    switch (selectedView) {
      case "release":
        return <AnalyticsRelease />;
      case "catalog":
        return <AnalyticsCatalog />;
      case "webvisits":
        return <WebVisits />;
      case "link":
        return <LinkView />;
      case "content":
        return <ContentView />;
      default:
        return (
          <div className="flex items-center justify-center h-full text-center text-gray-500">
            <p>Pick a view from the sidebar to get started.</p>
          </div>
        );
    }
  };

  return (
    <SidebarProvider className="relative">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 to-gray-800 -z-10"></div>
      <div className="absolute inset-0 bg-grid-white/[0.05] [mask-image:linear-gradient(to_bottom,white,transparent)] -z-10"></div>

      <motion.div 
        className="flex min-h-screen text-gray-100 antialiased"
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageVariants}
      >
        <div className="p-4 sm:p-6 md:p-8 absolute z-50">
          <SidebarTrigger />
        </div>
        <AppSidebar onSelectView={handleSelectView} />
        
        <motion.main
          className="flex-1 p-6 sm:p-8 md:p-10 ml-0 sm:ml-64 transition-all duration-300 overflow-y-auto"
          initial="hidden"
          animate="visible"
          variants={mainContentVariants}
        >
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Admin Dashboard
            </h1>
            <p className="mt-2 text-lg text-gray-400">
              Manage your site&apos;s analytics and content.
            </p>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-gray-800/50 backdrop-blur-md rounded-2xl shadow-xl p-6 sm:p-8 border border-gray-700 transform perspective-1000 rotate-x-0"
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </motion.main>
      </motion.div>
    </SidebarProvider>
  );
}