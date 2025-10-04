// import { motion } from "framer-motion";
// import { FaHammer, FaBuilding, FaRoad } from "react-icons/fa";

// const services = [
//   { icon: <FaHammer />, title: "Renovation", desc: "Professional home & office renovation." },
//   { icon: <FaBuilding />, title: "Architecture", desc: "Modern designs & structural planning." },
//   { icon: <FaRoad />, title: "Infrastructure", desc: "Roads, bridges, and heavy projects." },
// ];

// const Services = () => (
//   <section id="services" className="py-20 bg-gray-100 text-center">
//     <h2 className="text-3xl font-bold text-primary mb-10">Our Services</h2>
//     <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
//       {services.map((s, i) => (
//         <motion.div
//           key={i}
//           className="bg-white shadow-lg p-8 rounded-2xl hover:shadow-2xl transition"
//           whileHover={{ scale: 1.05 }}
//         >
//           <div className="text-5xl text-secondary mb-4 flex justify-center">{s.icon}</div>
//           <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
//           <p className="text-gray-600">{s.desc}</p>
//         </motion.div>
//       ))}
//     </div>
//   </section>
// );

// export default Services;
import React from "react";
import { motion } from "framer-motion";
import { FaBuilding, FaDraftingCompass, FaHardHat } from "react-icons/fa";

const services = [
  { icon: <FaBuilding size={40} />, title: "Residential Construction", desc: "Elegant homes built with precision and care." },
  { icon: <FaDraftingCompass size={40} />, title: "Architectural Design", desc: "Innovative designs blending modern and functional aesthetics." },
  { icon: <FaHardHat size={40} />, title: "Commercial Projects", desc: "High-end commercial structures for businesses." },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center px-6">
        <h2 className="text-4xl font-bold mb-10">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="p-8 bg-white shadow-lg rounded-xl hover:shadow-2xl transition"
            >
              <div className="text-primary mb-4">{s.icon}</div>
              <h3 className="font-semibold text-xl mb-2">{s.title}</h3>
              <p className="text-gray-600">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
