import React, { useEffect, useState } from "react";
import { FaCalendarAlt } from "react-icons/fa"; // icon before date

const Home = () => {
  const [tickets, setTickets] = useState([]);

  // Fetch data from local JSON file
  

  return (
    <div className="p-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {tickets.map((ticket) => (
        <div
          key={ticket.id}
          className="relative bg-white shadow-lg rounded-xl p-4 border hover:shadow-xl transition cursor-pointer"
        >
          {/* Top Row: Title (left) + Status (right) */}
          <div className="flex justify-between items-center mb-2">
            <h2 className="font-semibold text-lg text-gray-800">
              {ticket.title}
            </h2>

            <div className="flex items-center gap-2">
              {/* small colored circle before status */}
              <span
                className={`w-3 h-3 rounded-full ${
                  ticket.status === "in-progress"
                    ? "bg-yellow-400"
                    : "bg-green-500"
                }`}
              ></span>
              <span className="text-sm font-medium text-gray-600">
                {ticket.status}
              </span>
            </div>
          </div>

          {/* Middle: Description */}
          <p className="text-gray-700 text-sm mb-4 line-clamp-3">
            {ticket.description}
          </p>

          {/* Bottom Row */}
          <div className="flex justify-between items-center text-sm text-gray-600">
            <span>{ticket.customer}</span>
            <span>{ticket.name}</span>
            <div className="flex items-center gap-1">
              <FaCalendarAlt className="text-gray-500" />
              <span>{ticket.createdAt}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Home;
