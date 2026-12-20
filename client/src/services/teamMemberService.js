
const API_URL = "http://localhost:5000/api/team-members";

// Fetch all team members
export const getTeamMembers = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch team members");
  }

  return response.json();
};

// Add a team member
export const createTeamMember = async (memberData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(memberData),
  });

  if (!response.ok) {
    throw new Error("Failed to create team member");
  }

  return response.json();
};

// Update a team member
export const updateTeamMember = async (id, memberData) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(memberData),
  });

  if (!response.ok) {
    throw new Error("Failed to update team member");
  }

  return response.json();
};

// Delete a team member
export const deleteTeamMember = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete team member");
  }

  return response.json();
};
