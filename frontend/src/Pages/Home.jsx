import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import { MapPin, Info } from "lucide-react";

export const Home = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  // Dummy ambulance data
  const [ambulances, setAmbulances] = useState([
    { id: 1, name: "Ambulance 01", location: "MG Road", distance: "2 km", route: "MG Road → City Hospital" },
    { id: 2, name: "Ambulance 02", location: "Airport", distance: "5 km", route: "Airport → Downtown" },
    { id: 3, name: "Ambulance 03", location: "HSR Layout", distance: "4.5 km", route: "HSR Layout → City Hospital" },
  ]);

  // Dummy police data
  const policeInfo = {
    name: "deekshitha",
    badge: "P-1023",
    station: "Central Police Station",
  };

  return (
    <div className="w-full min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="flex justify-between items-center p-6 bg-gray-800/50 backdrop-blur-lg sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-blue-400">Police Dashboard</h1>
        <div className="text-right">
          <p className="text-gray-300">{policeInfo.name}</p>
          <p className="text-gray-400 text-sm">Badge: {policeInfo.badge}</p>
          <p className="text-gray-400 text-sm">{policeInfo.station}</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto p-6 space-y-8">
        {/* Ambulance Info */}
        <section data-aos="fade-up" className="grid md:grid-cols-1 gap-6">
          {ambulances.map((amb) => (
            <motion.div
              key={amb.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 + amb.id * 0.2 }}
              className="p-6 rounded-2xl bg-gray-800/70 border border-white/10 shadow-md"
            >
              <h2 className="text-xl font-bold text-blue-300 mb-2">{amb.name}</h2>
              <p className="text-gray-300 mb-1 flex items-center gap-2">
                <MapPin size={16} /> Location: {amb.location}
              </p>
              <p className="text-gray-300 mb-1 flex items-center gap-2">
                <Info size={16} /> Distance: {amb.distance}
              </p>
              <p className="text-gray-300 mb-1 flex items-center gap-2">
                <Info size={16} /> Route: {amb.route}
              </p>
            </motion.div>
          ))}
        </section>
      </main>
    </div>
  );
};
