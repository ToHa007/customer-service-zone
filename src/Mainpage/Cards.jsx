import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const Cards = ({ tickets, inProgress, resolved, onStart, onComplete }) => {
  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">

      {/* CUSTOMER TICKETS */}
      <div className="grid gap-6">
        <h2 className="text-xl font-bold">Customer Tickets</h2>

        {tickets.map(ticket => (
          <div
            key={ticket.id}
            className="bg-white p-4 rounded-xl shadow cursor-pointer"
            onClick={() => onStart(ticket)}
          >
            <h3 className="font-semibold">{ticket.title}</h3>
            <p className="text-sm text-gray-600">{ticket.description}</p>
          </div>
        ))}
      </div>

      {/* TASK STATUS */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-3">Task Status</h2>

        <AnimatePresence>
          {inProgress.map(task => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-between items-center border-b py-2"
            >
              <span>{task.title}</span>
              <button
                onClick={() => onComplete(task)}
                className="bg-green-500 text-white px-3 py-1 rounded"
              >
                Complete
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {inProgress.length === 0 && (
          <p className="text-gray-400 text-sm">No active tasks</p>
        )}
      </div>

      {/* RESOLVED LIST */}
      <div className="bg-white p-4 rounded-xl shadow lg:col-span-2">
        <h2 className="text-xl font-bold mb-3">Resolved</h2>

        {resolved.map(task => (
          <p key={task.id} className="text-green-600">
            ✔ {task.title}
          </p>
        ))}
      </div>

    </div>
  );
};

export default Cards;
