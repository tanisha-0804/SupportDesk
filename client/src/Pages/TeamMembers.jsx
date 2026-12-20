
import { useEffect, useState } from "react";
import {
  Users,
  UserPlus,
  Search,
  Ticket,
  Circle,
  X,
  Pencil,
  Trash2,
} from "lucide-react";

import {
  getTeamMembers,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
} from "../services/teamMemberService";

function TeamMembers() {
  const [members, setMembers] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const emptyForm = {
    name: "",
    email: "",
    role: "Agent",
    status: "Active",
    department: "Support",
  };

  const [formData, setFormData] = useState(emptyForm);

  // Fetch members from MongoDB
  const fetchMembers = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getTeamMembers();
      setMembers(data);
    } catch (err) {
      setError(err.message || "Unable to load team members");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  // Search functionality
  const filteredMembers = members.filter((member) =>
    member.name.toLowerCase().includes(search.toLowerCase()) ||
    member.email.toLowerCase().includes(search.toLowerCase())
  );

  // Add or update member
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError("");

      if (editingId) {
        await updateTeamMember(editingId, formData);
      } else {
        await createTeamMember(formData);
      }

      await fetchMembers();

      setFormData(emptyForm);
      setEditingId(null);
      setShowForm(false);
    } catch (err) {
      setError(err.message || "Unable to save team member");
    }
  };

  // Open edit form
  const handleEdit = (member) => {
    setFormData({
      name: member.name,
      email: member.email,
      role: member.role,
      status: member.status,
      department: member.department || "Support",
    });

    setEditingId(member._id);
    setShowForm(true);
  };

  // Delete member
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this team member?"
    );

    if (!confirmed) return;

    try {
      setError("");
      await deleteTeamMember(id);
      await fetchMembers();
    } catch (err) {
      setError(err.message || "Unable to delete team member");
    }
  };

  // Close modal
  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  // Generate initials
  const getInitials = (name) =>
    name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const activeCount = members.filter(
    (member) => member.status === "Active"
  ).length;

  const totalTickets = members.reduce(
    (total, member) => total + (member.tickets || 0),
    0
  );

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Team Members
          </h1>
          <p className="text-gray-500 mt-1">
            Manage your support team and track their performance.
          </p>
        </div>

        <button
          onClick={() => {
            setFormData(emptyForm);
            setEditingId(null);
            setShowForm(true);
          }}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg hover:bg-blue-700"
        >
          <UserPlus size={18} />
          Add Member
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white p-5 rounded-xl border border-gray-200">
          <div className="flex justify-between">
            <p className="text-sm text-gray-500">Total Members</p>
            <Users className="text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold mt-3">
            {members.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200">
          <div className="flex justify-between">
            <p className="text-sm text-gray-500">Active Members</p>
            <Circle className="text-green-500" />
          </div>
          <h2 className="text-2xl font-bold mt-3">
            {activeCount}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200">
          <div className="flex justify-between">
            <p className="text-sm text-gray-500">
              Total Assigned Tickets
            </p>
            <Ticket className="text-purple-600" />
          </div>
          <h2 className="text-2xl font-bold mt-3">
            {totalTickets}
          </h2>
        </div>

      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search
          size={18}
          className="absolute left-3 top-3 text-gray-400"
        />
        <input
          type="text"
          placeholder="Search team members..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center py-10 text-gray-500">
          Loading team members...
        </div>
      )}

      {/* Member Cards */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

          {filteredMembers.map((member) => (
            <div
              key={member._id}
              className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition"
            >

              <div className="flex items-center gap-3">

                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                  {getInitials(member.name)}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900">
                    {member.name}
                  </h3>
                  <p className="text-sm text-gray-500 truncate">
                    {member.email}
                  </p>
                </div>

              </div>

              <div className="flex justify-between items-center mt-5">

                <span className="text-sm bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                  {member.role}
                </span>

                <span className="flex items-center gap-1.5 text-sm text-gray-600">
                  <Circle
                    size={9}
                    fill="currentColor"
                    className={
                      member.status === "Active"
                        ? "text-green-500"
                        : "text-gray-400"
                    }
                  />
                  {member.status}
                </span>

              </div>

              <p className="text-xs text-gray-500 mt-3">
                Department: {member.department || "Support"}
              </p>

              <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-gray-100">

                <div>
                  <p className="text-xs text-gray-500">
                    Assigned Tickets
                  </p>
                  <p className="text-xl font-semibold mt-1">
                    {member.tickets || 0}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Resolved Tickets
                  </p>
                  <p className="text-xl font-semibold mt-1">
                    {member.resolved || 0}
                  </p>
                </div>

              </div>

              {/* Actions */}
              <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">

                <button
                  onClick={() => handleEdit(member)}
                  className="flex-1 flex items-center justify-center gap-2 border border-gray-200 rounded-lg py-2 text-sm hover:bg-gray-50"
                >
                  <Pencil size={15} />
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(member._id)}
                  className="flex-1 flex items-center justify-center gap-2 border border-red-200 text-red-600 rounded-lg py-2 text-sm hover:bg-red-50"
                >
                  <Trash2 size={15} />
                  Delete
                </button>

              </div>

            </div>
          ))}

        </div>
      )}

      {!loading && filteredMembers.length === 0 && (
        <div className="bg-white rounded-xl border p-10 text-center text-gray-500">
          {search ? "No team members found." : "No team members yet. Add your first member!"}
        </div>
      )}

      {/* Add / Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">

          <div className="bg-white rounded-xl w-full max-w-md p-6">

            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold">
                {editingId ? "Edit Team Member" : "Add Team Member"}
              </h2>

              <button
                onClick={closeForm}
                className="text-gray-500 hover:text-gray-800"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="block text-sm font-medium mb-1">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Role
                </label>
                <select
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      role: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2"
                >
                  <option value="Agent">Agent</option>
                  <option value="Manager">Manager</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Department
                </label>
                <input
                  type="text"
                  value={formData.department}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      department: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700"
              >
                {editingId ? "Save Changes" : "Add Team Member"}
              </button>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default TeamMembers;
