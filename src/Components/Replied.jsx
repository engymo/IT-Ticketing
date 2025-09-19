import React, { useState, useEffect } from "react";

export default function Replied() {
  const [data, setData] = useState([]);

  // تحميل التذاكر من الـ Fake API
  useEffect(() => {
    fetch("http://localhost:3001/tickets")
      .then((res) => res.json())
      .then((tickets) => setData(tickets))
      .catch((err) => console.error("Error fetching tickets:", err));
  }, []);

  return (
    <div className="overflow-x-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-lg font-bold mb-4">
        Replied Tickets
      </h2>
      <table className="min-w-full border border-gray-200 rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="py-2 px-4 text-left text-gray-600 font-medium border-b">
              Ticket ID
            </th>
            <th className="py-2 px-4 text-left text-gray-600 font-medium border-b">
              Username
            </th>
            <th className="py-2 px-4 text-center text-gray-600 font-medium border-b">
              User Message
            </th>
            <th className="py-2 px-4 text-center text-gray-600 font-medium border-b">
              Agent Reply
            </th>
            <th className="py-2 px-4 text-center text-gray-600 font-medium border-b">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((ticket) => (
            <tr key={ticket.id} className="hover:bg-gray-50">
              <td className="py-2 px-4 text-gray-700">{ticket.id}</td>
              <td className="py-2 px-4 text-gray-700">{ticket.username}</td>
              
              {/* رسالة اليوزر (أول رسالة) */}
              <td className="py-2 px-4 text-center text-gray-500 text-sm">
                {ticket.messages?.length > 0
                  ? ticket.messages[0].text
                  : "No message"}
              </td>

              {/* رد الـ IT (آخر رسالة) */}
              <td className="py-2 px-4 text-center text-gray-500 text-sm">
                {ticket.messages?.length > 1
                  ? ticket.messages[ticket.messages.length - 1].text
                  : "No reply yet"}
              </td>

              <td className="py-2 px-4 text-center">
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    ticket.status === "closed"
                      ? "bg-green-100 text-green-600"
                      : ticket.status === "in-progress"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {ticket.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
