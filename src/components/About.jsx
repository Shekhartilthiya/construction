import { motion } from "framer-motion";

const About = () => (
  <section id="about" className="py-20 bg-white text-center">
    <motion.div
      className="max-w-5xl mx-auto px-6"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-3xl font-bold text-primary mb-6">About Us</h2>
      <p className="text-gray-700 leading-relaxed">
        At <span className="font-semibold text-primary">BuildX Constructions</span>, we deliver
        exceptional construction solutions with integrity and innovation. From residential buildings to
        large-scale industrial projects, our team ensures quality, safety, and timely delivery.
      </p>
    </motion.div>
  </section>
);

export default About;
