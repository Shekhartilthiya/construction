// import { motion } from "framer-motion";

// const Hero = () => (
//   <section id="home" className="h-screen flex flex-col justify-center items-center text-center bg-cover bg-center" style={{ backgroundImage: "url('/construction-banner.jpg')" }}>
//     <motion.div
//       initial={{ opacity: 0, y: 40 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 1 }}
//       className="bg-black/50 p-8 rounded-xl text-white"
//     >
//       <h1 className="text-4xl md:text-6xl font-bold mb-4">Building Dreams with Precision</h1>
//       <p className="text-lg mb-6">Trusted Construction Partner for Residential, Commercial, and Industrial Projects</p>
//       <a href="#projects" className="bg-secondary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary transition-all">Explore Our Work</a>
//     </motion.div>
//   </section>
// );

// export default Hero;
import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1759390862014-dd57bf86e641?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative text-center text-white z-10"
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Building Your Dream, <span className="text-primary">Brick by Brick</span>
        </h1>
        <p className="text-lg max-w-xl mx-auto">
          We deliver premium construction solutions with quality, trust, and precision.
        </p>
        <button className="mt-6 px-6 py-3 bg-primary text-white rounded-lg hover:bg-yellow-500 transition">
          Get a Quote
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;
