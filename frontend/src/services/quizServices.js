const BASE_URL = "https://vocaby-ol0z.onrender.com/api/v1/quiz";

// --------------- GET ALL QUIZZES ----------------
export const getAllQuiz = async (token = null) => {
  const headers = token ? { Authorization: `Bearer ${token}` } : {};

  const res = await fetch(BASE_URL, {
    method: "GET",
    headers,
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to fetch quizzes");
  }

  const data = await res.json();
  console.log("get all quize inside:", data);

  //   return await res.json(); // will return { count, quizzes: [...] } based on role
  return data;
};

// --------------- GET SINGLE QUIZ ----------------

export const getSingleQuiz = async (quizId, token = null) => {
  const headers = token ? { Authorization: `Bearer ${token}` } : {};

  const res = await fetch(`${BASE_URL}/${quizId}`, {
    method: "GET",
    headers,
  });

  if (!res.ok) {
    const error = await res.json();
    console.error("API ERROR RESPONSE:", error);
    throw new Error(error.message || "Failed to fetch quiz");
  }

  const data = await res.json();
  console.log("API SUCCESS RESPONSE:", data);

  return data;
};

export const createQuiz = async (body, token) => {
  const res = await fetch(`${BASE_URL}/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to create quiz");
  }

  return await res.json();
};

// --------------- UPDATE QUIZ ----------------
export const updateQuiz = async (quizId, data, token = null) => {
  if (!quizId) throw new Error("Quiz ID is required");

  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };

  // Ensure prerequisiteLesson is always string
  const body = { ...data };
  if (!body.prerequisiteLesson) body.prerequisiteLesson = "";

  const res = await fetch(`${BASE_URL}/update/${quizId}`, {
    method: "PUT",
    headers,
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to update quiz");
  }

  const dataSet = await res.json();
  console.log("Updated Quiz data:", dataSet);

  return dataSet; // updated quiz object
};

export const deleteQuiz = async (quizId, token) => {
  console.log("Inside Delete: quizID ", quizId);
  console.log("Inside Delete: token ", token);

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  const res = await fetch(`${BASE_URL}/delete/${quizId}`, {
    method: "DELETE",
    headers,
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to delete quiz");
  }

  const data = await res.json();
  return data; // API response
};

// --------------- APPROVE QUIZ ----------------
export const approveQuiz = async (quizId, token) => {
  const headers = token ? { Authorization: `Bearer ${token}` } : {};

  const res = await fetch(`${BASE_URL}/approve/${quizId}`, {
    method: "PUT",
    headers,
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to approve quiz");
  }

  return await res.json(); // returns updated quiz
};

// --------------- REJECT QUIZ ----------------
export const rejectQuiz = async (quizId, token) => {
  const headers = token ? { Authorization: `Bearer ${token}` } : {};

  const res = await fetch(`${BASE_URL}/reject/${quizId}`, {
    method: "PUT",
    headers,
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to reject quiz");
  }

  return await res.json(); // returns updated quiz
};

// --------------- ADD QUESTION TO QUIZ ----------------
export const addQuestion = async (quizId, data, token = null) => {
  const headers = token
    ? {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      }
    : { "Content-Type": "application/json" };

  const res = await fetch(`${BASE_URL}/question/${quizId}`, {
    method: "POST",
    headers,
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to add question");
  }

  return await res.json(); // returns created question / updated quiz object
};

export const updateQuestion = async (questionId, data, token = null) => {
  const headers = token
    ? {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      }
    : { "Content-Type": "application/json" };

  const res = await fetch(`${BASE_URL}/question/${questionId}`, {
    method: "PUT",
    headers,
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to update question");
  }

  return await res.json(); // expected { message, updatedQuestion }
};

export const deleteQuestion = async (questionId, token = null) => {
  const headers = token ? { Authorization: `Bearer ${token}` } : {};

  const res = await fetch(`${BASE_URL}/question/${questionId}`, {
    method: "DELETE",
    headers,
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to delete question");
  }

  return await res.json(); // expected { message }
};

// --------------- SUBMIT QUIZ ----------------
export const submitQuiz = async (quizId, answers = [], token = null) => {
  if (!quizId) throw new Error("Quiz ID is required");
  if (!Array.isArray(answers) || answers.length === 0)
    throw new Error("Answers array is required");

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const res = await fetch(`${BASE_URL}/submit/${quizId}`, {
    method: "POST",
    headers,
    body: JSON.stringify({ answers }),
  });

  if (!res.ok) {
    const error = await res.json();
    console.error("Submit Quiz API Error:", error);
    throw new Error(error.message || "Failed to submit quiz");
  }

  const data = await res.json();
  console.log("Submit Quiz API Success:", data);
  return data; // typically returns submission status or obtained marks
};
