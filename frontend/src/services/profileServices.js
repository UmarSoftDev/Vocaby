const BASE_URL = " https://vocaby-ol0z.onrender.com/api/v1/user";

export const updateUser = async (userId, data, token) => {
  const res = await fetch(`${BASE_URL}/update/${userId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Failed to update user");
  }

  return res.json();
};
