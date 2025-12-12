import React, { useEffect } from "react";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";

export const Landing = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <div className="w-full h-full bg-black text-white scroll-smooth">
      {/* ---------------------- NAVBAR ---------------------- */}
      <nav className="fixed top-0 left-0 w-full bg-black/40 backdrop-blur-xl z-50 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-red-500">Path2Rescue</h1>

          <button className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition-all">
            <Link to="/login" className="text-white font-semibold">
              Login
            </Link>
          </button>
        </div>
      </nav>

      {/* ---------------------- HERO ---------------------- */}
      <section className="h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-red-900 px-6 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold text-white">
            Smart Ambulance Route System
          </h1>

          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            Live GPS → Route Calculation → Traffic Signal Control Faster
            emergency response with AI-assisted routing.
          </p>

          <button className="mt-6 px-8 py-3 rounded-xl bg-red-600 hover:bg-red-700 font-semibold transition-all text-lg">
            <Link to="/login" className="text-white font-semibold">
              Get Started
            </Link>
          </button>
        </motion.div>
      </section>

      {/* ---------------------- PAGE 1: FEATURES ---------------------- */}
      <section id="features" className="py-32 bg-black px-6">
        <h2 data-aos="fade-up" className="text-4xl font-bold text-center mb-12">
          🚑 Real-Time Emergency Intelligence
        </h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            {
              title: "Live GPS Tracking",
              desc: "Ambulance sends GPS every 1–2 seconds for accuracy.",
            },
            {
              title: "Instant Route Calculation",
              desc: "Backend auto-calculates fastest and safest route.",
            },
            {
              title: "Smart Signal Control",
              desc: "Traffic dashboard turns signals green along the path.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              data-aos="fade-up"
              className="p-8 rounded-2xl bg-gray-900/60 border border-white/10 hover:border-red-600 hover:bg-gray-900 transition-all"
            >
              <h3 className="text-2xl font-semibold mb-2 text-red-400">
                {item.title}
              </h3>
              <p className="text-gray-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------------- PAGE 2: TRAFFIC DASHBOARD ---------------------- */}
      <section
        id="dashboard"
        className="py-32 bg-gradient-to-br from-black via-red-900/20 to-black px-6"
      >
        <div data-aos="fade-right" className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">
            🚦 Traffic Department Dashboard
          </h2>
          <p className="text-gray-300 max-w-3xl">
            The dashboard receives route updates instantly, displays affected
            signals, and allows manual or automatic green-light control to help
            ambulances bypass traffic.
          </p>

          <div className="mt-10 p-8 rounded-2xl border border-white/10 bg-gray-900/50 shadow-lg">
            <ul className="space-y-4 text-lg">
              <li>✔ Shows signals along the ambulance route</li>
              <li>✔ Auto-switch to green when ambulance is approaching</li>
              <li>✔ Manual override for traffic officers</li>
              <li>✔ Real-time traffic heatmap integration</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ---------------------- PAGE 3: TECHNOLOGY ---------------------- */}
      <section id="technology" className="py-32 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <h2
            data-aos="zoom-in"
            className="text-4xl font-bold text-center mb-12"
          >
            🔧 Cutting-Edge Technology
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            <div data-aos="fade-right">
              <h3 className="text-2xl font-bold text-red-400 mb-3">
                Real-Time Services
              </h3>
              <p className="text-gray-300">
                Using WebSockets + Node.js backend to deliver live GPS and ETA
                updates instantly.
              </p>
            </div>

            <div data-aos="fade-left">
              <h3 className="text-2xl font-bold text-red-400 mb-3">
                AI Route Optimization
              </h3>
              <p className="text-gray-300">
                Machine learning models detect traffic patterns and reduce
                ambulance delays.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------- PAGE 4: CONTACT ---------------------- */}
      <section id="contact" className="py-32 bg-gray-900 px-6">
        <div data-aos="fade-up" className="max-w-xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">📞 Contact Us</h2>
          <p className="text-gray-300 mb-6">
            Have questions? Want to integrate our emergency system?
          </p>

          <button className="px-10 py-3 bg-red-600 hover:bg-red-700 rounded-xl font-semibold transition-all">
            Get in Touch
          </button>
        </div>
        
      </section>
      

      {/* ---------------------- FOOTER ---------------------- */}
      <footer className="py-6 text-center bg-black border-t border-white/10 text-gray-400">
        © 2025 Path2Rescue — Emergency Routing System
      </footer>
    </div>
  );
};
