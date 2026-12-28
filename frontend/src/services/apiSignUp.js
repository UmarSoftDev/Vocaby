export async function createStudent(data) {
  const res = await fetch("https://vocaby-ol0z.onrender.com/api/v1/auth/register", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("registeration failed");
  }

  return await res.json();
}
