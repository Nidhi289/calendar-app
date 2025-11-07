import React from "react";
import { motion } from "framer-motion";

const EventModal = ({ event, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="bg-white rounded-xl shadow-xl p-6 w-80"
      >
        <h2 className="text-xl font-semibold text-blue-700 mb-3">
          {event.title}
        </h2>
        <p className="text-gray-700 mb-1">
          <span className="font-semibold">Date:</span> {event.date}
        </p>
        <p className="text-gray-700 mb-1">
          <span className="font-semibold">Time:</span> {event.time}
        </p>
        <p className="text-gray-700 mb-3">
          <span className="font-semibold">Duration:</span> {event.duration}
        </p>
        <button
          onClick={onClose}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition"
        >
          Close
        </button>
      </motion.div>
    </div>
  );
};

export default EventModal;
