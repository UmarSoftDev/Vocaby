const BASE_URL = "https://vocaby-ol0z.onrender.com/api/v1/leaderboard";

// GET LEADERBOARD
export const getLeaderboard = async (token) => {
  const res = await fetch(`${BASE_URL}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch leaderboard");
  }

  const data = await res.json();
  return data;
};
