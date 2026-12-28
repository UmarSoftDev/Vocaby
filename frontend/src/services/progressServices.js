const BASE_URL = "https://vocaby-ol0z.onrender.com/api/v1/progress";

const STUDENTS_URL = "https://vocaby-ol0z.onrender.com/api/v1/user/students";

export const getMyProgress = async (token) => {
  const res = await fetch(`${BASE_URL}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to fetch progress");
  }

  const data = await res.json();

  console.log("INSIDE GET MY PROGESS FUCNTION:", data);

  return data;
};

export const markLessonAsWatched = async (lessonId, token) => {
  const res = await fetch(`${BASE_URL}/lesson/${lessonId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to mark lesson as watched");
  }

  return await res.json();
};

export const getAllStudents = async (token) => {
  const res = await fetch(STUDENTS_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to fetch students");
  }

  const data = await res.json();
  console.log("studnet :", data);

  return data.students;
};

export const getSingleProgress = async ({ studentId, token }) => {
  const res = await fetch(`${BASE_URL}/${studentId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to fetch student progress");
  }

  const data = await res.json();

  console.log("INSIDE GET SINGLE PROGRESS FUNCTION:", data.progress);

  // Return only the progress object
  return data.progress;
};
