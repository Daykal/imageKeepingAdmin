import { useState, useEffect, useMemo, useRef } from "react";
import axios from "axios";
import api from "../lib/axios.js";
import InspirationCard from "./InspirationCard.jsx";
export default function InspirationGallery({ onSelect }) {
  const ranRef = useRef(false); // guard for dev strict mode
  const params = useMemo(() => new URLSearchParams(window.location.search), []);
  const [imageName] = useState(params.get("imageName") ?? "hat");
  const [width] = useState(Number(params.get("width") ?? 1));
  const [height] = useState(Number(params.get("height") ?? 1));
  const [amount] = useState(Number(params.get("amount") ?? 1));
  const [needsGeneration] = useState(parseBool(params.get("needsGeneration")));
  console.log({ imageName, width, height, amount, needsGeneration });

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImageForPopup, setSelectedImageForPopup] = useState(null);

  function parseBool(v) {
    return String(v).toLowerCase() === "true";
  }


  useEffect(() => {
    
    if (ranRef.current) return;
    ranRef.current = true;
    
    async function fetchImages() {
      try {
        const payload = {
          imageName,
          width: Number(width),                      // ensure number
          height: Number(height),                      // ensure number
          amount: Number(amount),                      // ensure number
          needsGeneration: String(needsGeneration),    // "true"/"false"
        };
        console.log("POST /create payload:", payload);

        const response = await api.post("storefront/create", payload, {
          headers: { "Content-Type": "application/json" },
        });

        console.log("✅ Raw API Response:", response.data);

        // Extract only the real https:// part
        const cleaned = (response.data || []).map((img) => {
          const match = img.itemSrc.match(/https?:\/\/.+/);
          return {
            ...img,
            itemSrc: match ? match[0] : null, // null if no valid URL found
          };
        });

        console.log(
          "🖼️ Cleaned URLs:",
          cleaned.map((i) => i.itemSrc)
        );

        setImages(cleaned);
      } catch (err) {
        console.error("❌ Error fetching images:", err);
        setError("Failed to fetch images");
      } finally {
        setLoading(false);
      }
    }

    fetchImages();
  }, [imageName, amount, needsGeneration]);

  if (loading) {
    return (
      <div className="mt-10 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
        <p className="mt-4 text-gray-600">Connecting to server...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-10 text-center">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mx-auto max-w-md">
          <h3 className="font-bold">Connection Error</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-10">
  
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-6">
          {images.map((url, idx) => (
            <div key={idx} className="mb-6 flex justify-center">
              <img 
                src={url.itemSrc}
                alt="Generated hat " 
                className="w-64 h-64 object-cover rounded-lg shadow-lg" 
                onClick={() => setSelectedImageForPopup(url.itemSrc)}
              />

              
            </div>
          ))}
      </div>

      {/* Image Popup Modal */}
      {selectedImageForPopup && (
        <div 
          className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-90 flex items-center justify-center z-[9999]"
          onClick={() => setSelectedImageForPopup(null)}
        >
          <div className="relative w-full h-full flex items-center justify-center p-4">
            <button
              onClick={() => setSelectedImageForPopup(null)}
              className="absolute top-6 right-6 text-white text-3xl font-bold bg-black bg-opacity-60 rounded-full w-12 h-12 flex items-center justify-center hover:bg-opacity-80 transition-opacity z-10"
            >
              ×
            </button>
            <img
              src={selectedImageForPopup}
              alt="Large view"
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </div>
  );
}
