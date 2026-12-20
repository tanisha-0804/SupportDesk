
import { useTickets } from "../context/TicketContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

import {
  Search,
  Plus,
  Filter,
  Clock,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";

function Tickets() {
  const { tickets, addTicket } = useTickets();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    subject: "",
    customer: "",
    email: "",
    description: "",
    priority: "Medium",
  });

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Create a new ticket
  const handleCreateTicket = (e) => {
    e.preventDefault();

    const newTicket = {
      ...formData,
      id: `SD-${Date.now().toString().slice(-6)}`,
      status: "Open",
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      messages: [],
    };

    addTicket(newTicket);

    setFormData({
      subject: "",
      customer: "",
      email: "",
      description: "",
      priority: "Medium",
    });

    setShowModal(false);
  };

  // Search and filter tickets
  const filteredTickets = tickets.filter((ticket) => {
    const query = search.toLowerCase();

    const matchesSearch =
      ticket.id.toLowerCase().includes(query) ||
      ticket.subject.toLowerCase().includes(query) ||
      ticket.customer.toLowerCase().includes(query);

    const matchesStatus =
      status === "All" || ticket.status === status;

    return matchesSearch && matchesStatus;
  });

  // Status styles
  const statusStyle = {
    Open: "bg-orange-100 text-orange-700",
    "In Progress": "bg-blue-100 text-blue-700",
    Resolved: "bg-green-100 text-green-700",
  };

  // Priority styles
  const priorityStyle = {
    Urgent: "text-red-600",
    High: "text-orange-600",
    Medium: "text-yellow-600",
    Low: "text-gray-500",
  };

  return (
    <div className="space-y-7">

      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Support Tickets
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Manage and track customer support requests.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-5 py-3 rounded-xl text-sm font-medium"
        >
          <Plus size={18} />
          Create Ticket
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

        <div className="bg-white p-5 rounded-2xl border border-gray-100">
          <div className="flex items-center gap-3">
            <Clock className="text-orange-500" />
            <span className="text-gray-500 text-sm">Open</span>
          </div>

          <h2 className="text-2xl font-bold mt-3">
            {tickets.filter((t) => t.status === "Open").length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100">
          <div className="flex items-center gap-3">
            <AlertCircle className="text-blue-500" />
            <span className="text-gray-500 text-sm">In Progress</span>
          </div>

          <h2 className="text-2xl font-bold mt-3">
            {tickets.filter((t) => t.status === "In Progress").length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-green-500" />
            <span className="text-gray-500 text-sm">Resolved</span>
          </div>

          <h2 className="text-2xl font-bold mt-3">
            {tickets.filter((t) => t.status === "Resolved").length}
          </h2>
        </div>

      </div>

      {/* Search and Filter */}
      <div className="bg-white p-5 rounded-2xl border border-gray-100 flex flex-wrap gap-4 justify-between">

        <div className="flex items-center gap-3 bg-gray-50 border border-gray-100 px-4 py-3 rounded-xl flex-1 min-w-[220px]">

          <Search size={19} className="text-gray-400" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tickets or customers..."
            className="bg-transparent outline-none w-full text-sm"
          />

        </div>

        <div className="flex items-center gap-2">

          <Filter size={18} className="text-gray-500" />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none bg-white"
          >
            <option value="All">All Status</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

        </div>
      </div>

      {/* Tickets Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">

        <div className="p-6">
          <h2 className="font-bold text-lg">
            All Tickets
          </h2>

          <p className="text-sm text-gray-400 mt-1">
            {filteredTickets.length} tickets found
          </p>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[750px] text-left">

            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-6 py-4">Ticket ID</th>
                <th className="px-6 py-4">Subject</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Priority</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Date</th>
              </tr>
            </thead>

            <tbody>

              {filteredTickets.map((ticket) => (

                <tr
                  key={ticket.id}
                  onClick={() =>
                    navigate(`/tickets/${ticket.id}`)
                  }
                  className="border-t border-gray-100 hover:bg-violet-50 cursor-pointer transition"
                >

                  <td className="px-6 py-4 text-violet-600 font-semibold text-sm">
                    #{ticket.id}
                  </td>

                  <td className="px-6 py-4 text-sm font-medium text-gray-800">
                    {ticket.subject}
                  </td>

                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-gray-700">
                      {ticket.customer}
                    </p>

                    <p className="text-xs text-gray-400">
                      {ticket.email}
                    </p>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`text-sm font-semibold ${
                        priorityStyle[ticket.priority] || "text-gray-500"
                      }`}
                    >
                      {ticket.priority}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                        statusStyle[ticket.status] || "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {ticket.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-500">
                    {ticket.date}
                  </td>

                </tr>

              ))}

              {filteredTickets.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-10 text-gray-400"
                  >
                    No matching tickets found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>
        </div>
      </div>

      {/* Create Ticket Modal */}
      {showModal && (

        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">

            <div className="flex justify-between items-center p-6 border-b border-gray-100">

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Create New Ticket
                </h2>

                <p className="text-sm text-gray-400 mt-1">
                  Enter the customer's support request.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

            </div>

            <form
              onSubmit={handleCreateTicket}
              className="p-6 space-y-4"
            >

              <div>
                <label className="block text-sm font-medium mb-2">
                  Ticket Subject
                </label>

                <input
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Enter ticket subject"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-violet-200"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Customer Name
                  </label>

                  <input
                    name="customer"
                    value={formData.customer}
                    onChange={handleChange}
                    required
                    placeholder="Full name"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-violet-200"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Customer Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="email@example.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-violet-200"
                  />
                </div>

              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="4"
                  placeholder="Describe the customer's issue..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-violet-200 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Priority
                </label>

                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none bg-white"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-3">

                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-medium"
                >
                  Create Ticket
                </button>

              </div>

            </form>

          </div>
        </div>

      )}

    </div>
  );
}

export default Tickets;
