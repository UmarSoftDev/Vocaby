const BASE_URL = " https://vocaby-ol0z.onrender.com/api/v1/announcement";

// Get All Announcements using fetch
export const getAllAnnouncements = async (token) => {
  const res = await fetch(`${BASE_URL}/`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || "Failed to fetch announcements");
  }

  const result = await res.json();
  return result; // { count, announcements: [] }
};

// Create Announcement
export async function createAnnouncement(payload, token) {
  if (!payload.title || !payload.content || !payload.level)
    throw new Error("All fields are required");

  const res = await fetch(`${BASE_URL}/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to create announcement");
  return data;
}

// Update Announcement
export const updateAnnouncement = async (announcementId, payload, token) => {
  const res = await fetch(`${BASE_URL}/update/${announcementId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to update announcement");
  return data;
};

// Delete Announcement
export const deleteAnnouncement = async (announcementId, token) => {
  const res = await fetch(`${BASE_URL}/delete/${announcementId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to delete announcement");
  return data;
};
