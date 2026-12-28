const BASE_URL = `https://vocaby-ol0z.onrender.com/api/v1/certificate`;

export const generateCertificate = async (token) => {
  const res = await fetch(`${BASE_URL}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
};

export const getAllCertificates = async (token) => {
  const res = await fetch(`${BASE_URL}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Unable to load certificates");
  }

  return data;
};
