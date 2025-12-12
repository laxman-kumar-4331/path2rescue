import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import { MapPin, Clock, AlertCircle, Loader, Phone } from "lucide-react";
import { useAdminStore } from "../Store/useAdminStore";

export const AmbulanceDashboard = () => {
  const { authUser, logout } = useAdminStore();
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  // Mock data
  const [ambulances, setAmbulances] = useState([
    {
      id: 1,
      name: "Ambulance 01",
      status: "On Route",
      eta: "5 min",
      location: "MG Road",
      emergency: false,
      driver: { name: "Ravi Kumar", phone: "9876543210" },
    },
    {
      id: 2,
      name: "Ambulance 02",
      status: "Idle",
      eta: "-",
      location: "-",
      emergency: true,
      driver: { name: "Sita Devi", phone: "9123456780" },
    },
    {
      id: 3,
      name: "Ambulance 03",
      status: "On Route",
      eta: "12 min",
      location: "HSR Layout",
      emergency: false,
      driver: { name: "Arjun Reddy", phone: "9988776655" },
    },
  ]);

  // Notify Traffic Department
  const notifyTraffic = (ambulance) => {
    alert(`Traffic department notified for ${ambulance.name}!`);
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Header */}
      <header className="flex justify-between items-center p-6 bg-gray-900/50 backdrop-blur-lg shadow-md sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-red-500">Path2Rescue </h1>
        <div className="flex items-center gap-4">
          <button className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition">
            {authUser && (
        <button
          onClick={logout}
          className="bg-red-600 px-4 py-2 rounded hover:bg-red-700 transition"
        >
          Logout
        </button>
      )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-6 space-y-8">

        {/* Ambulance Cards */}
        <section data-aos="fade-up" className="grid md:grid-cols-3 gap-6">
          {ambulances.map((amb) => (
            <motion.div
              key={amb.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 + amb.id * 0.2 }}
              className="p-6 rounded-2xl bg-gray-800/60 border border-white/10 shadow-lg hover:shadow-red-500/50 transition-all"
            >
              <h2 className="text-xl font-bold text-red-400 mb-2">{amb.name}</h2>
              <p className="text-gray-300 mb-1">
                Status:{" "}
                <span className={`${amb.status === "On Route" ? "text-green-400" : "text-yellow-400"} font-semibold`}>
                  {amb.status}
                </span>
              </p>
              <p className="text-gray-300 mb-1 flex items-center gap-1">
                <Clock size={16} /> ETA: {amb.eta}
              </p>
              <p className="text-gray-300 mb-1 flex items-center gap-1">
                <MapPin size={16} /> Location: {amb.location}
              </p>

              {/* Driver Info */}
              <div className="text-gray-300 mb-3">
                <p className="flex items-center gap-1">
                  <strong>Driver:</strong> {amb.driver.name}
                </p>
                <p className="flex items-center gap-1">
                  <Phone size={16} /> {amb.driver.phone}
                </p>
              </div>

              {amb.emergency && (
                <p className="flex items-center gap-2 text-red-500 font-bold mb-3">
                  <AlertCircle size={16} /> Emergency!
                </p>
              )}

              {/* Notify Traffic Button */}
              <button
                onClick={() => notifyTraffic(amb)}
                className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
              >
                Notify Traffic Department
              </button>
            </motion.div>
          ))}
        </section>

        {/* Live Map Placeholder */}
        <section data-aos="fade-up" className="rounded-2xl bg-gray-900/60 border border-white/10 h-96 flex items-center justify-center text-gray-400">
          <p className="text-xl">🗺️ Map will be here (Google Maps / Mapbox)</p>
        </section>

        {/* Notifications */}
        <section data-aos="fade-up" className="rounded-2xl bg-gray-900/60 border border-white/10 p-6">
          <h2 className="text-xl font-bold text-red-400 mb-4">Notifications</h2>
          <ul className="space-y-2">
            <li className="bg-gray-800/40 p-3 rounded flex items-center justify-between hover:bg-red-900/20 transition">
              Ambulance 02 has received a new emergency request.
              <span className="text-gray-300 text-sm">2 min ago</span>
            </li>
            <li className="bg-gray-800/40 p-3 rounded flex items-center justify-between hover:bg-red-900/20 transition">
              Traffic signal turned green for Ambulance 01.
              <span className="text-gray-300 text-sm">5 min ago</span>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
};
