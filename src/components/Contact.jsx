// import { useState } from "react";
// import api from "../api/Api";

// const Contact = () => {
//   const [form, setForm] = useState({ name: "", email: "", message: "" });
//   const [success, setSuccess] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await api.post("/contacts", form);
//       setSuccess("Message sent successfully!");
//       setForm({ name: "", email: "", message: "" });
//     } catch {
//       setSuccess("Something went wrong.");
//     }
//   };

//   return (
//     <section id="contact" className="py-20 bg-gray-100">
//       <h2 className="text-3xl font-bold text-primary text-center mb-10">Contact Us</h2>
//       <form onSubmit={handleSubmit} className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-md">
//         <input
//           type="text"
//           placeholder="Name"
//           value={form.name}
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//           className="w-full border p-3 mb-4 rounded-md"
//           required
//         />
//         <input
//           type="email"
//           placeholder="Email"
//           value={form.email}
//           onChange={(e) => setForm({ ...form, email: e.target.value })}
//           className="w-full border p-3 mb-4 rounded-md"
//           required
//         />
//         <textarea
//           placeholder="Message"
//           value={form.message}
//           onChange={(e) => setForm({ ...form, message: e.target.value })}
//           className="w-full border p-3 mb-4 rounded-md"
//           required
//         ></textarea>
//         <button type="submit" 
//          className="w-full bg-primary text-black w-full py-3 rounded-md hover:bg-secondary transition-all  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
//         // className=""
//         >
//           Send Message
//         </button>
//         {success && <p className="text-center text-green-600 mt-3">{success}</p>}
//       </form>
//     </section>
//   );
// };

// export default Contact;
import React, { useState } from "react";
import axiosClient from "../api/Api";
import { motion } from "framer-motion";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    try {
      await axiosClient.post("/contacts", form);
      setStatus("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("Error sending message");
      console.error(err);
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto px-6 text-center"
      >
        <h2 className="text-4xl font-bold mb-10">Get in Touch</h2>
        <p className="mb-8 text-gray-600">
          Have a question or want to discuss your next project? Drop us a message below.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-xl p-8 text-left space-y-6"
        >
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full mt-2 border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-primary"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full mt-2 border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-primary"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows="4"
              className="w-full mt-2 border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-primary"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-primary text-black px-6 py-3 rounded-md hover:bg-yellow-500 transition w-full"
          >
            Send Message
          </button>

          {status && (
            <p className="text-center mt-4 text-sm text-gray-700">{status}</p>
          )}
        </form>
      </motion.div>
    </section>
  );
};

export default Contact;
