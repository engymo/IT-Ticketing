import React, { useEffect, useState } from 'react';
import TicketModal from './TicketModal';

function TicketTable() {
  const [data, setData] = useState([]);
    const [SelectedTicket, setSelectedTicket] = useState(null);
  
    useEffect(() => {
      const fetchTickets = async () => {
        const res = await fetch("http://localhost:3001/tickets");
        const result = await res.json();
        setData(result);
      };
  
      fetchTickets();
      const interval = setInterval(fetchTickets, 5000);
      return () => clearInterval(interval);
  
    }, []);


  return (
    <>
      <div className="md:hidden space-y-4">
        {data.map((ticket) => (
          <div key={ticket.id}
            className=" p-4 rounded-lg border border-gray-100 shadow-md">
            <p className="text-sm text-gray-500">ID: {ticket.id}</p>
            <h2 className="text-lg font-bold text-red-500">{ticket.title}</h2>
            <p className="text-gray-700">{ticket.description}</p>
            <div className="flex items-center gap-2 mt-2">
              <span
                className={`px-3 py-1 text-xs rounded-full
                      ${ticket.status === 'open' ? 'bg-pink-800 text-white' : ''} 
                      ${ticket.status === 'closed' ? 'bg-indigo-950 text-white' : ''} 
                      ${ticket.status === 'in-progress' ? 'bg-purple-200' : ''}`}
              >
                {ticket.status}
              </span>
              <span
                className={`px-3 py-1 text-xs rounded-full
                      ${ticket.priority === 'high' ? 'bg-red-200 ' : ''} 
                      ${ticket.priority === 'medium' ? 'bg-green-200 ' : ''} 
                      ${ticket.priority === 'low' ? 'bg-yellow-200 text-white' : ''}`}
              >
                {ticket.priority}
              </span>
            </div>
            <button
              className="px-5  rounded-xl
                       cursor-pointer mt-2
                       shadow-lg hover:shadow-md duration-200 transition-all text-gray-600 bg-neutral-100"
              onClick={() => setSelectedTicket(ticket)}
            >
              View
            </button>
            <TicketModal ticket={SelectedTicket} onClose={() => setSelectedTicket(null)} />

          </div>
        ))}
      </div>

    </>
  )
}

export default TicketTable
