// ===============================
// feedbackService.js
// ===============================

const BASE_URL = "https://vocaby-ol0z.onrender.com/api/v1/lesson/feedback";

// ===================================================
// CREATE FEEDBACK
// ===================================================
export async function createFeedback(lessonId, text, token) {
  if (!lessonId) throw new Error("Lesson ID is required");
  const trimmedText = (text || "").trim();
  if (!trimmedText) throw new Error("Comment text is empty");

  const payload = { content: trimmedText };
  const res = await fetch(`${BASE_URL}/create/${lessonId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to post feedback");
  return data;
}

// ===================================================
// UPDATE FEEDBACK
// ===================================================
export async function updateFeedback(feedbackId, text, token) {
  if (!feedbackId) throw new Error("Feedback ID is required");
  const trimmedText = (text || "").trim();
  if (!trimmedText) throw new Error("Updated comment cannot be empty");

  const payload = { content: trimmedText };
  const res = await fetch(`${BASE_URL}/update/${feedbackId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to update feedback");
  return data;
}

// ===================================================
// DELETE FEEDBACK
// ===================================================
export async function deleteFeedback(feedbackId, token) {
  if (!feedbackId) throw new Error("Feedback ID is required");

  const res = await fetch(`${BASE_URL}/delete/${feedbackId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to delete feedback");
  return data;
}

// ===================================================
// CREATE REPLY
// ===================================================
export async function createReply(feedbackId, content, token) {
  if (!feedbackId) throw new Error("Feedback ID is required");
  const trimmedText = (content || "").trim();
  if (!trimmedText) throw new Error("Reply cannot be empty");

  const payload = { content: trimmedText };
  const res = await fetch(`${BASE_URL}/reply/create/${feedbackId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to create reply");
  return data;
}

// ===================================================
// UPDATE REPLY
// ===================================================
export async function updateReply(feedbackId, replyId, content, token) {
  if (!feedbackId) throw new Error("Feedback ID is required");
  if (!replyId) throw new Error("Reply ID is required");
  const trimmedText = (content || "").trim();
  if (!trimmedText) throw new Error("Reply cannot be empty");

  const payload = { content: trimmedText };
  const res = await fetch(`${BASE_URL}/${feedbackId}/update/${replyId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to update reply");
  return data;
}

// ===================================================
// DELETE REPLY
// ===================================================
export async function deleteReply(feedbackId, replyId, token) {
  if (!feedbackId) throw new Error("Feedback ID is required");
  if (!replyId) throw new Error("Reply ID is required");

  const res = await fetch(`${BASE_URL}/${feedbackId}/delete/${replyId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to delete reply");
  return data;
}

// ===================================================
// GET FEEDBACKS (Fixed: Handles array or object response)
// ===================================================
export async function getFeedbacks(lessonId, token = null) {
  if (!lessonId) throw new Error("Lesson ID is required");

  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}/${lessonId}`, {
    method: "GET",
    headers,
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch feedbacks");

  // Fix: Return array correctly whether API returns array or object
  if (Array.isArray(data)) return data;
  return data.feedbacks || [];
}
