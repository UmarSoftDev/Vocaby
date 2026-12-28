// ===============================
// Assignment Services (FINAL)
// ===============================

const BASE_URL = "https://vocaby-ol0z.onrender.com/api/v1/assignment";

const LESSON_URL = "https://vocaby-ol0z.onrender.com/api/v1/lesson";

// CREATE ASSIGNMENT
export const createAssignment = async (data, token) => {
  const res = await fetch(`${BASE_URL}/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to create assignment");
  }

  return await res.json();
};

// GET ALL ASSIGNMENTS
export const getAllAssignments = async (token) => {
  const res = await fetch(`${BASE_URL}/`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to fetch assignments");
  }

  const data = await res.json();
  console.log("inside getAll assignemnts:", data);
  return data.assignments || [];
};

// UPDATE ASSIGNMENT
export const updateAssignment = async (assignmentId, data, token) => {
  const res = await fetch(`${BASE_URL}/update/${assignmentId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to update assignment");
  }

  return await res.json();
};

// ===============================
// DELETE ASSIGNMENT (NEW)
// ===============================
export const deleteAssignment = async (assignmentId, token) => {
  const res = await fetch(`${BASE_URL}/delete/${assignmentId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to delete assignment");
  }

  return await res.json();
};

// 🔥 NEW: Get teacher’s created lessons for dropdown
export const getMyLessons = async (token) => {
  const res = await fetch(`${LESSON_URL}/my-lessons`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to fetch lessons");
  }

  return await res.json();
};

// APPROVE ASSIGNMENT
export const approveAssignment = async (assignmentId, token) => {
  const res = await fetch(`${BASE_URL}/approve/${assignmentId}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to approve assignment");
  }

  return await res.json();
};

// REJECT ASSIGNMENT
export const rejectAssignment = async (assignmentId, token) => {
  const res = await fetch(`${BASE_URL}/reject/${assignmentId}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to reject assignment");
  }

  return await res.json();
};

// SUBMIT ASSIGNMENT (STUDENT)
export const submitAssignment = async (assignmentId, content, token) => {
  const res = await fetch(`${BASE_URL}/${assignmentId}/submit`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ content }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to submit assignment");
  }

  return await res.json();
};

// GET ALL SUBMISSIONS FOR A SPECIFIC ASSIGNMENT (Teacher only)
export const getAllSubmissions = async (assignmentId, token) => {
  const res = await fetch(`${BASE_URL}/${assignmentId}/submissions`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to fetch submissions");
  }

  const data = await res.json();
  console.log(data);

  return data;
};

export const markSubmission = async (
  submissionId,
  { marks, feedback },
  token
) => {
  const res = await fetch(`${BASE_URL}/submission/${submissionId}/mark`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ marks, feedback }),
  });

  if (!res.ok) throw new Error("Failed to mark submission");

  const data = await res.json();
  console.log("INSIDE MARKSUBMISSION: ", data);
  return data;
};
