import React, { useEffect, useState } from "react";
import axiosClient from "../api/Api";
import { motion } from "framer-motion";

const Events = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axiosClient.get("/events");
        setEvents(res.data);
      } catch (err) {
        console.error("Error fetching events:", err);
      }
    };
    fetchEvents();
  }, []);

  return (
    <section id="events" className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-14">Our Events & Milestones</h2>

        {events.length === 0 ? (
          <p className="text-center text-gray-500">Loading events...</p>
        ) : (
          <div className="relative border-l-4 border-primary pl-8 md:pl-0 md:border-0 md:grid md:grid-cols-2 md:gap-8">
            {events.map((event, index) => (
              <motion.div
                key={event.id || index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`mb-10 md:mb-16 relative md:flex md:items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Line dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full z-10"></div>

                {/* Card */}
                <div className="md:w-1/2 bg-white shadow-xl rounded-xl p-6 relative z-10 hover:shadow-2xl transition duration-300">
                  <img
                    src={event.imageUrl || "https://via.placeholder.com/400x200"}
                    alt={event.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h3 className="text-xl font-semibold text-primary mb-2">{event.name}</h3>
                  <p className="text-gray-700 mb-2">{event.description}</p>
                  <p className="text-sm text-gray-500">📅 {event.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Events;
