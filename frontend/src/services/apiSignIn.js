export async function signInUser(formData) {
  const res = await fetch(" https://vocaby-ol0z.onrender.com/api/v1/auth/login", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  if (!res.ok) throw new Error("login Faild");
  return await res.json();
}
