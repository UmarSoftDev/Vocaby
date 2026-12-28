const BASE_URL = "https://vocaby-ol0z.onrender.com/api/v1/admin";



export const getAdminDashboard = async (token) => {
  const res = await fetch(`${BASE_URL}/dashboard`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch admin dashboard");
  }

  const data = await res.json();
  return data;
};
