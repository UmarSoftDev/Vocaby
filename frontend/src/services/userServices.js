const BASE_URL = "https://vocaby-ol0z.onrender.com/api/v1";

export async function getAllUsers(token) {
  try {
    const res = await fetch(`${BASE_URL}/user`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json().catch(() => {});

    if (!res.ok) {
      throw new Error(data.message || "something went wrong!");
    }

    return data;
  } catch (err) {
    console.error("Network/Server error", err.message);
    throw err;
  }
}

export async function updateUserRole(userId, token, newRole) {
  try {
    const res = await fetch(`${BASE_URL}/user/update/${userId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(newRole),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new Error(data.message || "Something went wrong!");
    }

    return data;
  } catch (err) {
    console.error("server / network error ", err.message);
    throw err;
  }
}

export async function deleteUser(token, userId) {
  try {
    const res = await fetch(`${BASE_URL}/user/delete/${userId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json().catch(() => {});
    if (!res.ok) {
      throw new Error(data.message || "something went wrong!");
    }

    return data;
  } catch (err) {
    console.error("server / network errro", err.message);
    throw err;
  }
}

export async function createUser(token, newUser) {
  try {
    const res = await fetch(`${BASE_URL}/user/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(newUser),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new Error(data.message || "Something went wrong!");
    }

    return data;
  } catch (err) {
    console.error("server / network error ", err.message);
    throw err;
  }
}
