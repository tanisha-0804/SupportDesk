
import { useParams, useNavigate } from "react-router-dom";
import { useTickets } from "../context/TicketContext";
import ReplyBox from "../components/tickets/ReplyBox";

import {
  ArrowLeft,
  User,
  Mail,
  MessageSquare,
  Clock,
  AlertCircle,
} from "lucide-react";

function TicketDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { tickets, addReply, updateTicket } = useTickets();

  const ticket = tickets.find((t) => t.id === id);

  if (!ticket) {
    return (
      <div className="bg-white rounded-2xl p-10 text-center">
        <h2 className="text-xl font-bold">Ticket Not Found</h2>

        <button
          onClick={() => navigate("/tickets")}
          className="mt-5 bg-violet-600 text-white px-5 py-3 rounded-xl"
        >
          Back to Tickets
        </button>
      </div>
    );
  }

  const handleReply = (message) => {
    const newMessage = {
      id: Date.now(),
      sender: "Support Agent",
      role: "Agent",
      message,
      time: new Date().toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    addReply(ticket.id, newMessage);
  };

  const handleStatusChange = (e) => {
    updateTicket(ticket.id, {
      status: e.target.value,
    });
  };

  const handlePriorityChange = (e) => {
    updateTicket(ticket.id, {
      priority: e.target.value,
    });
  };

  const statusStyle = {
    Open: "bg-orange-100 text-orange-700",
    "In Progress": "bg-blue-100 text-blue-700",
    Resolved: "bg-green-100 text-green-700",
  };

  return (
    <div className="space-y-6">

      {/* Back Button */}
      <button
        onClick={() => navigate("/tickets")}
        className="flex items-center gap-2 text-gray-500 hover:text-violet-600"
      >
        <ArrowLeft size={18} />
        Back to Tickets
      </button>

      {/* Ticket Header */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">

        <div className="flex flex-wrap justify-between gap-4">

          <div>
            <p className="text-sm text-violet-600 font-semibold">
              #{ticket.id}
            </p>

            <h1 className="text-2xl font-bold mt-2">
              {ticket.subject}
            </h1>

            <p className="text-sm text-gray-400 mt-2">
              Created on {ticket.date}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">

            <span className={`px-3 py-2 rounded-lg text-sm font-semibold ${statusStyle[ticket.status] || "bg-gray-100 text-gray-700"}`}>
              {ticket.status}
            </span>

            <span className="px-3 py-2 rounded-lg bg-gray-100 text-gray-700 text-sm font-semibold">
              {ticket.priority} Priority
            </span>

          </div>
        </div>

      </div>

      {/* Ticket Controls */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">

        <h2 className="font-bold text-lg mb-4">
          Manage Ticket
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          <div>
            <label className="block text-sm font-medium mb-2">
              Ticket Status
            </label>

            <select
              value={ticket.status}
              onChange={handleStatusChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none"
            >
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Priority
            </label>

            <select
              value={ticket.priority}
              onChange={handlePriorityChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Urgent">Urgent</option>
            </select>
          </div>

        </div>
      </div>

      {/* Customer Information */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">

        <h2 className="font-bold text-lg mb-5">
          Customer Information
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          <div className="flex items-center gap-3">
            <User className="text-violet-600" />

            <div>
              <p className="text-xs text-gray-400">Customer Name</p>
              <p className="font-medium">{ticket.customer}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="text-violet-600" />

            <div>
              <p className="text-xs text-gray-400">Email Address</p>
              <p className="font-medium">{ticket.email}</p>
            </div>
          </div>

        </div>
      </div>

      {/* Issue Description */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">

        <h2 className="font-bold text-lg mb-3">
          Issue Description
        </h2>

        <p className="text-gray-600 leading-7">
          {ticket.description}
        </p>

      </div>

      {/* Conversation */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">

        <div className="flex items-center gap-2 mb-6">
          <MessageSquare className="text-violet-600" />

          <h2 className="font-bold text-lg">
            Conversation ({ticket.messages?.length || 0})
          </h2>
        </div>

        {ticket.messages?.length > 0 ? (

          <div className="space-y-4">

            {ticket.messages.map((msg) => (

              <div
                key={msg.id}
                className="bg-gray-50 rounded-xl p-4 border border-gray-100"
              >

                <div className="flex justify-between flex-wrap gap-2">

                  <div>
                    <p className="font-semibold text-gray-800">
                      {msg.sender}
                    </p>

                    <p className="text-xs text-violet-600">
                      {msg.role}
                    </p>
                  </div>

                  <p className="text-xs text-gray-400 flex items-center gap-1">
                    <Clock size={13} />
                    {msg.time}
                  </p>

                </div>

                <p className="text-sm text-gray-600 mt-3 leading-6">
                  {msg.message}
                </p>

              </div>

            ))}

          </div>

        ) : (

          <p className="text-gray-400 text-sm text-center py-8">
            No conversation yet. Start a conversation below.
          </p>

        )}

        <ReplyBox onSend={handleReply} />

      </div>

    </div>
  );
}

export default TicketDetails;
