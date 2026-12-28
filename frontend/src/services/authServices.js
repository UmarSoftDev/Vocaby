const BASE_URL = `https://vocaby-ol0z.onrender.com/api/v1/auth`;

export function handleGoogleSignIn() {
  window.location.href = `${BASE_URL}/google`;
}

export function handleFacebookSignIn() {
  window.location.href = `${BASE_URL}/facebook`;
}

export async function handleResetPassword(data) {
  const res = await fetch(`${BASE_URL}/forgot-password`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Forgot passward error");

  return await res.json();
}
