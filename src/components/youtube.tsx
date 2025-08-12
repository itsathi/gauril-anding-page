"use client";

import React, { useState, useEffect } from "react";
import { Youtube } from "lucide-react";
import axios from "axios";

interface YoutubeItem {
  _id: string;
  youtube: string;
}

// Function to convert various YouTube URL formats to an embed URL
function convertToEmbedUrl(url: string): string {
  try {
    let videoId = "";
    const urlObj = new URL(url);

    // Handles standard links like "https://www.youtube.com/watch?v=VIDEO_ID"
    if (urlObj.hostname.includes("youtube.com") && urlObj.searchParams.get("v")) {
      videoId = urlObj.searchParams.get("v") || "";
    } 
    // Handles short links like "https://youtu.be/VIDEO_ID"
    else if (urlObj.hostname.includes("youtu.be")) {
      videoId = urlObj.pathname.substring(1);
    } 
    // Handles embed links that are already in the correct format
    else if (urlObj.hostname.includes("youtube.com") && urlObj.pathname.includes("/embed/")) {
      return url;
    }

    return videoId ? `https://www.youtube.com/embed/${videoId}` : "";
  } catch (err) {
    // Return empty string for invalid URLs to prevent errors
    console.error("Invalid YouTube URL:", url);
    return "";
  }
}

export default function YoutubeSection() {
  const [youtubeLinks, setYoutubeLinks] = useState<YoutubeItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios
      .get("/api/links/youtube")
      .then((response) => {
        const data = response.data;
        // Check if the response is an array (from stuff.find({}))
        if (Array.isArray(data)) {
          setYoutubeLinks(data);
        } 
        // Or if it's a single object (from stuff.findOne())
        else if (data && typeof data === 'object') {
          setYoutubeLinks([data]);
        } 
        // Handle invalid formats
        else {
          setError("Invalid data format received from the API.");
        }
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setError("Failed to fetch YouTube links.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-white">Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (youtubeLinks.length === 0)
    return <p className="text-white">No YouTube links found.</p>;

  return (
    <div className="flex flex-col items-center p-4 rounded-2xl mt-10 mb-5 max-w-3xl mx-auto">
      <a
        href="https://youtube.com/@gorypaighan?feature=shared"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full flex justify-center"
      >
        <button className="bg-[#18181b] hover:bg-[#27272a] p-3 rounded-lg flex items-center gap-3">
          <Youtube className="h-6 w-6 text-[#ff0000]" />
          <span className="font-semibold text-lg">
            Subscribe to Gauri on YouTube
          </span>
        </button>
      </a>

      {youtubeLinks.map((item) => (
        <div key={item._id} className="mt-5 w-full max-w-xl aspect-video">
          <iframe
            width="560"
            height="315"
            src={convertToEmbedUrl(item.youtube)}
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      ))}
    </div>
  );
}