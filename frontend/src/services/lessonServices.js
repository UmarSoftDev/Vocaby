const BASE_URL = `https://vocaby-ol0z.onrender.com/api/v1`;

export async function createLesson(token, formData) {
  try {
    const res = await fetch(`${BASE_URL}/lesson/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    });

    console.log(res);

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Something went wrong!");
    }

    console.log(data);

    return data;
  } catch (err) {
    console.error(err.message);
    throw err;
  }
}

export async function getLesson(token) {
  try {
    const res = await fetch(`${BASE_URL}/lesson`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Something went wrong!");
    }

    return data;
  } catch (err) {
    console.error(err.message);
    throw err;
  }
}

export async function updateLesson(token, formData, lessonId) {
  try {
    const res = await fetch(`${BASE_URL}/lesson/update/${lessonId}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json().catch(() => {});
    if (!res.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    return data;
  } catch (err) {
    console.error(err.message);
    throw err;
  }
}

export async function deleteLesson(token, lessonId) {
  try {
    const res = await fetch(`${BASE_URL}/lesson/delete/${lessonId}`, {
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
