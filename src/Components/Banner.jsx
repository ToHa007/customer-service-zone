import React, { useEffect, useState } from "react";
import Cards from "../Mainpage/Cards";
import vector1 from "../Assets/vector1.png";
import vector2 from "../Assets/vector2.png";
import { toast } from "react-toastify";

const Banner = () => {
  const [tickets, setTickets] = useState([]);
  const [inProgress, setInProgress] = useState([]);
  const [resolved, setResolved] = useState([]);

  useEffect(() => {
    fetch("/TicketsCard.json")
      .then(res => res.json())
      .then(data => setTickets(data));
  }, []);

  // START TASK
  const startTask = (ticket) => {
    if (inProgress.find(t => t.id === ticket.id)) return;

    setInProgress(prev => [...prev, ticket]);
    setTickets(prev => prev.filter(t => t.id !== ticket.id));

    toast.info(`"${ticket.title}" added to In Progress`);
  };

  // COMPLETE TASK
  const completeTask = (ticket) => {
    setInProgress(prev => prev.filter(t => t.id !== ticket.id));
    setResolved(prev => [...prev, ticket]);

    toast.success(`"${ticket.title}" marked as completed`);
  };

  return (
    <>
      {/* COUNTERS */}
      <section className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 bg-gradient-to-r from-purple-600 to-blue-500 h-60 rounded-lg text-white flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-4xl font-bold">In Progress</h2>
            <p className="text-5xl">{inProgress.length}</p>
          </div>
        </div>

        <div className="flex-1 bg-gradient-to-r from-green-400 to-green-600 h-60 rounded-lg text-white flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-4xl font-bold">Resolved</h2>
            <p className="text-5xl">{resolved.length}</p>
          </div>
        </div>
      </section>

      <Cards
        tickets={tickets}
        inProgress={inProgress}
        resolved={resolved}
        onStart={startTask}
        onComplete={completeTask}
      />
    </>
  );
};

export default Banner;
