// this function loads token or user info from localStorage after page refresh

export function loadAuth() {
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;
  return { token, user };
}
