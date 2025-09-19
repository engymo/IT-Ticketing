import React, { useState, useEffect } from "react";
import { Formik, Form, Field } from 'formik';
import { AiOutlineClose } from "react-icons/ai";

function TicketModal({ ticket, onClose }) {
  const [messages, setMessages] = useState([]);
  const [note, setNote] = useState("");

  // لما يفتح المودال، نحمل رسائل التذكرة
  useEffect(() => {
    if (ticket) {
      setMessages(ticket.messages || []);
    }
  }, [ticket]);

  if (!ticket) return null;

  const handleReply = async () => {
    if (!note.trim()) return;

    const newReply = {
      text: note,
      time: new Date().toLocaleString(),
      sender: "admin",
    };

    const updatedMessages = [...messages, newReply];
    setMessages(updatedMessages);
    setNote("");

    // تحديث الرسائل في التذكرة (Fake API)
    try {
      await fetch(`http://localhost:3001/tickets/${ticket.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });
    } catch (err) {
      console.error("Failed to update ticket:", err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white w-[600px] p-6 rounded shadow-lg relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-xl text-gray-500 hover:text-black"
        >
          <AiOutlineClose />
        </button>

        <h2 className="text-lg font-bold bg-yellow-50 shadow-md w-1/2 rounded-full px-3 py-1 mb-5">
          {ticket.description}...
        </h2>

        <Formik
          initialValues={{ status: ticket.status || " " }}
          onSubmit={() => { }}
        >
          {() => (
            <Form className="text-sm">
              <div className="flex justify-between gap-2">
                <div className="flex-1">
                  <label className="font-semibold">Name :</label>
                  <p className="bg-gray-50 p-2 rounded shadow-sm">{ticket.name}</p>
                </div>
                <div className="flex-1">
                  <label className="font-semibold ">Phone number :</label>
                  <p className="bg-gray-50 p-2 rounded shadow-sm">{ticket.phone}</p>
                </div>
              </div>

              <div className="mt-2">
                <label className="font-semibold">Status :</label>
                <Field
                  as="select"
                  name="status"
                  className="ms-3 px-2 py-1 mb-2 rounded-lg bg-gray-50 outline-none shadow-sm"
                >
                  <option value="Resolved">open</option>
                  <option value="in-progress">in-progress</option>
                  <option value="Rejected">closed</option>
                </Field>
              </div>

              <div>

                <label className="font-semibold ">Priority :</label>
                <Field className="bg-gray-50 py-1 px-2 rounded-lg shadow-sm ms-3 outline-none"
                  name="priority"
                  as="select"
                >
                  <option value="high">high</option>
                  <option value="medium">medium</option>
                  <option value="low">low</option>
                </Field>
              </div>
              <div className="mt-3">
                <label className="font-semibold ">Description :</label>
                <p className="bg-gray-50 p-2 rounded shadow-sm ">{ticket.description}</p>
              </div>

              <div className="mt-3">
                <label className="font-semibold">Conversation :</label>
                <div className="bg-gray-50 p-3 rounded max-h-40 overflow-y-auto space-y-2 shadow-sm">
                  {messages.length === 0 ? (
                    <p className="text-gray-400 text-sm">No replies yet...</p>
                  ) : (
                    messages.map((reply, index) => (
                      <div
                        key={index}
                        className={`p-2 rounded text-sm shadow-sm max-w-[70%] ${reply.sender === "admin"
                          ? "bg-blue-100 ml-auto text-right"
                          : "bg-gray-200 mr-auto text-left"
                          }`}
                      >
                        <p>{reply.text}</p>
                        <span className="text-xs text-gray-500 block">
                          {reply.time}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="mt-3">
                <label className="font-semibold">Agent Reply :</label>
                <textarea
                  rows="3"
                  placeholder="Write your reply..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full p-2 border rounded mt-2 text-gray-500 text-sm border-gray-300 focus:outline-none"
                />
              </div>

              <button
                onClick={handleReply}
                type="button"
                className="mt-3 rounded-full w-1/2 bg-stone-500 shadow-xl hover:shadow-md
                  px-4 py-2 transition-all duration-400 cursor-pointer font-bold"
              >
                Reply
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}

export default TicketModal;
