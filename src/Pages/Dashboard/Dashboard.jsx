import React, { useEffect, useState } from 'react';
import TicketModal from '../../Components/TicketModal';
import Admin from '../../Components/Admin';
import TicketTable from '../../Components/TicketTable';

function Dashboard() {
  const [data, setData] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);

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
      <div className="container mx-auto p-4 min-h-screen">

        <Admin />

        <h1 className="font-bold text-3xl mb-4">Tickets</h1>
        {/* جدول ريسبونسيف */}
        <div className="overflow-x-auto shadow-sm rounded-lg">
          <table className="min-w-full border-collapse hidden md:table ">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2">ID</th>
                <th className="p-2">Title</th>
                <th className="p-2">Description</th>
                <th className="p-2">Status</th>
                <th className="p-2">Priority</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((ticket) => (
                
                <tr key={ticket.id} className="border-b border-gray-200 hover:bg-gray-100">
                  <td className="p-2 text-center">{ticket.id}</td>
                  <td className="p-2 text-center font-bold text-red-500 cursor-pointer">Issue</td>
                  <td className="p-2 text-center">{ticket.description}</td>
                  <td className="p-2 text-center">
                    <span
                      className={`px-5 py-1 text-sm
                        ${ticket.status === 'open' ? 'bg-fuchsia-100 rounded-xl cursor-pointer' : ''} 
                        ${ticket.status === 'closed' ? 'bg-emerald-100  rounded-xl cursor-pointer line-through' : ''} 
                        ${ticket.status === 'in-progress' ? 'bg-green-100 rounded-xl cursor-pointer' : ''}`}
                    >
                      {ticket.status}
                    </span>
                  </td>
                  <td className="p-2 text-center">
                    <span
                      className={`px-3 py-1 text-xs sm:px-5 sm:text-sm
                        ${ticket.priority === 'high' ? 'bg-indigo-100  rounded-xl cursor-pointer' : ''} 
                        ${ticket.priority === 'medium' ? 'bg-fuchsia-100 rounded-xl cursor-pointer' : ''} 
                        ${ticket.priority === 'low' ? 'bg-emerald-50  rounded-xl cursor-pointer' : ''}`}
                    >
                      {ticket.priority}
                    </span>
                  </td>
                  <td className="p-2 text-center">
                    <button
                      className="px-5  rounded-xl
                       cursor-pointer
                       shadow-lg hover:shadow-md duration-200 transition-all text-gray-600 bg-neutral-100"
                      onClick={() => setSelectedTicket(ticket)}
                    >
                      View
                    </button>
                  </td>
                </tr>
                
              ))}
            </tbody>
          </table>

          {/* نسخة الموبايل (كروت) */}
          <TicketTable />
        </div>

        {/* Modal */}
        <TicketModal ticket={selectedTicket} onClose={() => setSelectedTicket(null)} />
      </div>

    </>
  );
}

export default Dashboard;
