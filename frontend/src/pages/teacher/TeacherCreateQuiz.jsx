import React, { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

import styles from "./TeacherCreateQuiz.module.css";
import {
  getAllQuiz,
  createQuiz,
  updateQuiz,
  deleteQuiz,
  addQuestion,
  getSingleQuiz,
  updateQuestion,
  deleteQuestion,
} from "../../services/quizServices";
import { getMyLessons } from "../../services/assignmentServices";
import Loader from "../../components/Loader";

const TeacherQuizzes = () => {
  const { token } = useSelector((state) => state.auth);
  const queryClient = useQueryClient();

  const [openModal, setOpenModal] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [addQuestionModalOpen, setAddQuestionModalOpen] = useState(false);

  // NEW: Manage Questions modal state
  const [manageQuestionsOpen, setManageQuestionsOpen] = useState(false);
  const [selectedQuiz, setSelectedQuiz] = useState(null);

  // NEW: Edit question modal state + selected question
  const [editQuestionModalOpen, setEditQuestionModalOpen] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    level: "beginner",
    category: "grammar",
    prerequisiteLesson: "",
  });

  // --- add question form state ---
  const [questionForm, setQuestionForm] = useState({
    question: "",
    options: ["", ""], // start with 2 options
    answer: "",
    marks: 1,
  });

  // --- edit question form state (for updating an existing question) ---
  const [editQuestionForm, setEditQuestionForm] = useState({
    question: "",
    options: ["", ""],
    answer: "",
    marks: 1,
  });

  // ---------------- FETCH QUIZZES ----------------
  const { data: quizData = { quizzes: [] }, isLoading } = useQuery({
    queryKey: ["teacher-quizzes"],
    queryFn: () => getAllQuiz(token),
    enabled: !!token,
  });

  const quizzes = quizData.quizzes || [];

  // ---------------- FETCH LESSONS ----------------
  const { data: lessonsData, isLoading: lessonsLoading } = useQuery({
    queryKey: ["my-lessons"],
    queryFn: () => getMyLessons(token),
    enabled: !!token,
  });
  const lessons = lessonsData?.lessons || [];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ---------------- CREATE QUIZ ----------------
  const createMutation = useMutation({
    mutationFn: (body) => createQuiz(body, token),
    onSuccess: () => {
      toast.success("Quiz created successfully!");
      setFormData({
        title: "",
        description: "",
        level: "beginner",
        category: "grammar",
        prerequisiteLesson: "",
      });
      setOpenModal(false);

      // 🔥 Invalidate EVERYWHERE
      queryClient.invalidateQueries(["teacher-quizzes"]);
      queryClient.invalidateQueries(["quizzes"]);
      queryClient.invalidateQueries(["progress"]);
    },
    onError: (err) => toast.error(err.message),
  });

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    createMutation.mutate(formData);
  };

  // ---------------- UPDATE QUIZ ----------------
  const editMutation = useMutation({
    mutationFn: ({ quizId, data }) => updateQuiz(quizId, data, token),
    onSuccess: (updatedQuiz) => {
      toast.success("Quiz updated successfully!");
      setEditModalOpen(false);

      // 🔥 Update teacher list instantly
      queryClient.setQueryData(["teacher-quizzes"], (oldData) => {
        if (!oldData) return { quizzes: [] };

        const updatedQuizzes = oldData.quizzes.map((quiz) =>
          quiz._id === updatedQuiz._id ? updatedQuiz : quiz
        );

        return { ...oldData, quizzes: updatedQuizzes };
      });

      // 🔥 Invalidate student & progress
      queryClient.invalidateQueries(["quizzes"]);
      queryClient.invalidateQueries(["progress"]);
    },
    onError: (err) => toast.error(err.response?.data?.message || err.message),
  });

  const handleEditSubmit = (e) => {
    e.preventDefault();

    const safeData = {
      ...formData,
      prerequisiteLesson: formData.prerequisiteLesson || "",
    };

    editMutation.mutate({ quizId: selectedQuiz._id, data: safeData });
  };

  // ---------------- DELETE QUIZ ----------------
  const deleteMutation = useMutation({
    mutationFn: (quizId) => deleteQuiz(quizId, token),
    onSuccess: () => {
      toast.success("Quiz deleted successfully!");
      setDeleteModalOpen(false);

      // 🔥 Invalidate EVERYWHERE
      queryClient.invalidateQueries(["teacher-quizzes"]);
      queryClient.invalidateQueries(["quizzes"]);
      queryClient.invalidateQueries(["progress"]);
    },
    onError: (err) => toast.error(err.response?.data?.message || err.message),
  });

  const handleDelete = (quiz) => {
    setSelectedQuiz(quiz);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (selectedQuiz) {
      deleteMutation.mutate(selectedQuiz._id);
    }
  };

  // ---------------- ADD QUESTION MUTATION ----------------
  const addQuestionMutation = useMutation({
    mutationFn: ({ quizId, data }) => addQuestion(quizId, data, token),
    onSuccess: () => {
      toast.success("Question added successfully!");
      setAddQuestionModalOpen(false);

      // Reset form
      setQuestionForm({
        question: "",
        options: ["", ""],
        answer: "",
        marks: 1,
      });

      // 🔥 Refresh teacher list + single quiz + student list
      queryClient.invalidateQueries(["teacher-quizzes"]);
      queryClient.invalidateQueries(["single-quiz"]);
      queryClient.invalidateQueries(["quizzes"]);
    },
    onError: (err) => {
      const msg = err?.message || "Failed to add question";
      toast.error(msg);
    },
  });

  // --------------- Add Question handlers ---------------
  const openAddQuestionModal = (quiz) => {
    setSelectedQuiz(quiz);
    setAddQuestionModalOpen(true);
    // reset form
    setQuestionForm({
      question: "",
      options: ["", ""],
      answer: "",
      marks: 1,
    });
  };

  const handleQuestionChange = (e) => {
    setQuestionForm({ ...questionForm, [e.target.name]: e.target.value });
  };

  const handleOptionChange = (index, value) => {
    const newOpts = [...questionForm.options];
    newOpts[index] = value;
    setQuestionForm({ ...questionForm, options: newOpts });
    // if answer was previously a value that changed, keep answer if still present
    if (!newOpts.includes(questionForm.answer)) {
      setQuestionForm((prev) => ({ ...prev, answer: "" }));
    }
  };

  const addOption = () => {
    if (questionForm.options.length >= 5) return;
    setQuestionForm((prev) => ({ ...prev, options: [...prev.options, ""] }));
  };

  const removeOption = (index) => {
    if (questionForm.options.length <= 2) return;
    const newOpts = questionForm.options.filter((_, i) => i !== index);
    setQuestionForm((prev) => ({
      ...prev,
      options: newOpts,
      answer: newOpts.includes(prev.answer) ? prev.answer : "",
    }));
  };

  const handleAddQuestionSubmit = (e) => {
    e.preventDefault();

    // basic client side validation
    const q = questionForm.question.trim();
    const options = questionForm.options.map((o) => o.trim()).filter((o) => o);
    const answer = questionForm.answer.trim();
    const marks = Number(questionForm.marks);

    if (!q) return toast.error("Question is required");
    if (options.length < 2)
      return toast.error("At least 2 options are required");
    if (options.length > 5) return toast.error("Maximum 5 options allowed");
    if (!answer) return toast.error("Answer is required");
    if (!options.includes(answer))
      return toast.error("Answer must be one of the options");
    if (!marks || marks <= 0)
      return toast.error("Marks must be a positive number");

    const payload = {
      question: q,
      options,
      answer,
      marks,
    };

    addQuestionMutation.mutate({ quizId: selectedQuiz._id, data: payload });
  };

  // -------------------- Manage Questions (GET single quiz) --------------------
  const singleQuizQuery = useQuery({
    queryKey: ["single-quiz", selectedQuiz?._id],
    queryFn: () => getSingleQuiz(selectedQuiz._id, token),
    enabled: !!manageQuestionsOpen && !!selectedQuiz && !!token,
    // keep previous data while refetching to avoid UI flicker
    keepPreviousData: true,
    onError: (err) => {
      // show friendly message
      toast.error(err?.message || "Failed to load questions");
      // close modal if unauthorized or other fatal error? keep open so user can retry
    },
  });

  const questions = singleQuizQuery.data?.quiz?.questions || [];

  // -------------------- Update / Delete question mutations --------------------
  const updateQuestionMutation = useMutation({
    mutationFn: ({ questionId, data }) =>
      updateQuestion(questionId, data, token),
    onSuccess: () => {
      toast.success("Question updated successfully!");
      setEditQuestionModalOpen(false);
      setSelectedQuestion(null);
      queryClient.invalidateQueries(["single-quiz"]);
      queryClient.invalidateQueries(["teacher-quizzes"]);
    },
    onError: (err) => {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to update question";
      toast.error(msg);
    },
  });

  const deleteQuestionMutation = useMutation({
    mutationFn: (questionId) => deleteQuestion(questionId, token),
    onSuccess: () => {
      toast.success("Question deleted");
      queryClient.invalidateQueries(["single-quiz"]);
      queryClient.invalidateQueries(["teacher-quizzes"]);
    },
    onError: (err) => {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to delete question";
      toast.error(msg);
    },
  });

  // Edit question helpers
  const openEditQuestionModal = (question) => {
    setSelectedQuestion(question);
    setEditQuestionForm({
      question: question.question || "",
      options: [...(question.options || [])],
      answer: question.answer || "",
      marks: question.marks || 1,
    });
    setEditQuestionModalOpen(true);
  };

  const handleEditQuestionChange = (e) => {
    setEditQuestionForm({
      ...editQuestionForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleEditOptionChange = (index, value) => {
    const newOpts = [...editQuestionForm.options];
    newOpts[index] = value;
    setEditQuestionForm({ ...editQuestionForm, options: newOpts });
    if (!newOpts.includes(editQuestionForm.answer)) {
      setEditQuestionForm((prev) => ({ ...prev, answer: "" }));
    }
  };

  const addEditOption = () => {
    if (editQuestionForm.options.length >= 5) return;
    setEditQuestionForm((prev) => ({
      ...prev,
      options: [...prev.options, ""],
    }));
  };

  const removeEditOption = (index) => {
    if (editQuestionForm.options.length <= 2) return;
    const newOpts = editQuestionForm.options.filter((_, i) => i !== index);
    setEditQuestionForm((prev) => ({
      ...prev,
      options: newOpts,
      answer: newOpts.includes(prev.answer) ? prev.answer : "",
    }));
  };

  const handleEditQuestionSubmit = (e) => {
    e.preventDefault();

    const q = editQuestionForm.question.trim();
    const options = editQuestionForm.options
      .map((o) => o.trim())
      .filter((o) => o);
    const answer = (editQuestionForm.answer || "").trim();
    const marks = Number(editQuestionForm.marks);

    if (!q) return toast.error("Question is required");
    if (options.length < 2)
      return toast.error("At least 2 options are required");
    if (options.length > 5) return toast.error("Maximum 5 options allowed");
    if (!answer) return toast.error("Answer is required");
    if (!options.includes(answer))
      return toast.error("Answer must be one of the options");
    if (!marks || marks <= 0)
      return toast.error("Marks must be a positive number");

    const payload = {
      question: q,
      options,
      answer,
      marks,
    };

    if (!selectedQuestion?._id) return toast.error("No question selected");
    updateQuestionMutation.mutate({
      questionId: selectedQuestion._id,
      data: payload,
    });
  };

  const handleDeleteQuestion = (question) => {
    const ok = window.confirm(`Delete question: "${question.question}" ?`);
    if (!ok) return;
    deleteQuestionMutation.mutate(question._id);
  };

  // -------------------------------- UI --------------------------------
  return (
    <div className={styles.container}>
      {/* HEADER */}
      <div className={styles.headerTop}>
        <h2 className={styles.title}>Manage Quizzes</h2>
        <button className={styles.createBtn} onClick={() => setOpenModal(true)}>
          + Create Quiz
        </button>
      </div>

      {/* TABLE */}
      {isLoading ? (
        <Loader />
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Title</th>
                <th>Level</th>
                <th>Category</th>
                <th>Total Marks</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {quizzes.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: 15 }}>
                    No quizzes yet.
                  </td>
                </tr>
              )}
              {quizzes
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                .map((quiz) => (
                  <tr key={quiz._id}>
                    <td>{quiz.title}</td>
                    <td>{quiz.level}</td>
                    <td>{quiz.category}</td>
                    <td>{quiz.totalMarks}</td>
                    <td>{quiz.status}</td>
                    <td>
                      <button
                        className={styles.viewBtn}
                        onClick={() => {
                          setSelectedQuiz(quiz);
                          setEditModalOpen(true);
                          setFormData({
                            title: quiz.title,
                            description: quiz.description || "",
                            level: quiz.level,
                            category: quiz.category,
                            prerequisiteLesson: quiz.prerequisiteLesson || "",
                          });
                        }}
                      >
                        <FiEdit2 />
                      </button>

                      <button
                        className={styles.viewBtn}
                        style={{ marginLeft: "8px", background: "#dc3545" }}
                        onClick={() => handleDelete(quiz)}
                      >
                        <FiTrash2 />
                      </button>

                      <button
                        className={styles.viewBtn}
                        style={{ marginLeft: "8px", background: "#20a39e" }}
                        onClick={() => openAddQuestionModal(quiz)}
                      >
                        Add Question
                      </button>

                      {/* NEW Manage Questions button */}
                      <button
                        className={styles.viewBtn}
                        style={{ marginLeft: "8px", background: "#4b7bec" }}
                        onClick={() => {
                          setSelectedQuiz(quiz);
                          setManageQuestionsOpen(true);
                        }}
                      >
                        Manage Questions
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteModalOpen && selectedQuiz && (
        <div className={styles.modalBackdrop}>
          <div className={styles.modalBox}>
            <h3 className={styles.deleteModelHeading}>Delete Quiz</h3>
            <p className={styles.deleteModelPara}>
              Are you sure you want to delete "{selectedQuiz.title}"?
            </p>
            <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
              <button className={styles.submitBtn} onClick={confirmDelete}>
                Delete
              </button>
              <button
                className={styles.closeBtn}
                onClick={() => setDeleteModalOpen(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CREATE QUIZ MODAL */}
      {openModal && (
        <div className={styles.modalBackdrop}>
          <div className={styles.modalBox}>
            <h3>Create Quiz</h3>
            <form className={styles.form} onSubmit={handleCreateSubmit}>
              <div className={styles.formGroup}>
                <label>Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.formGroup}>
                <label>Level *</label>
                <select
                  name="level"
                  value={formData.level}
                  onChange={handleChange}
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advance">Advance</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label>Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="grammar">Grammar</option>
                  <option value="vocabulary">Vocabulary</option>
                  <option value="reading">Reading</option>
                  <option value="writing">Writing</option>
                  <option value="listening">Listening</option>
                  <option value="speaking">Speaking</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label>Prerequisite Lesson (Optional)</label>
                {lessonsLoading ? (
                  <p>Loading lessons...</p>
                ) : (
                  <select
                    name="prerequisiteLesson"
                    value={formData.prerequisiteLesson}
                    onChange={handleChange}
                  >
                    <option value="">None</option>
                    {lessons.map((lesson) => (
                      <option key={lesson._id} value={lesson._id}>
                        {lesson.title}
                      </option>
                    ))}
                    <option value="">Remove</option>
                  </select>
                )}
              </div>

              <button type="submit" className={styles.submitBtn}>
                {createMutation.isPending ? "Creating..." : "Create Quiz"}
              </button>
            </form>
            <button
              className={styles.closeBtn}
              onClick={() => setOpenModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* EDIT QUIZ MODAL */}
      {editModalOpen && selectedQuiz && (
        <div className={styles.modalBackdrop}>
          <div className={styles.modalBox}>
            <h3 className={styles.editModelHeading}>Edit Quiz</h3>

            <form className={styles.form} onSubmit={handleEditSubmit}>
              <div className={styles.formGroup}>
                <label>Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.formGroup}>
                <label>Level *</label>
                <select
                  name="level"
                  value={formData.level}
                  onChange={handleChange}
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advance">Advance</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label>Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="grammar">Grammar</option>
                  <option value="vocabulary">Vocabulary</option>
                  <option value="reading">Reading</option>
                  <option value="writing">Writing</option>
                  <option value="listening">Listening</option>
                  <option value="speaking">Speaking</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label>Prerequisite Lesson (Optional)</label>
                {lessonsLoading ? (
                  <p>Loading lessons...</p>
                ) : (
                  <select
                    name="prerequisiteLesson"
                    value={formData.prerequisiteLesson}
                    onChange={handleChange}
                  >
                    <option value="">None</option>
                    {lessons.map((lesson) => (
                      <option key={lesson._id} value={lesson._id}>
                        {lesson.title}
                      </option>
                    ))}
                    <option value="">Remove</option>
                  </select>
                )}
              </div>

              <button type="submit" className={styles.submitBtn}>
                {editMutation.isPending ? "Updating..." : "Update Quiz"}
              </button>
            </form>
            <button
              className={styles.closeBtn}
              onClick={() => setEditModalOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* ADD QUESTION MODAL */}
      {addQuestionModalOpen && selectedQuiz && (
        <div className={styles.modalBackdrop}>
          <div className={styles.modalBox}>
            <h3 className={styles.addQuesHeading}>
              Add Question to "{selectedQuiz.title}"
            </h3>

            <form className={styles.form} onSubmit={handleAddQuestionSubmit}>
              <div className={styles.formGroup}>
                <label>Question *</label>
                <textarea
                  name="question"
                  value={questionForm.question}
                  onChange={handleQuestionChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>Options (2 - 5) *</label>
                {questionForm.options.map((opt, idx) => (
                  <div key={idx} className={styles.optionRow}>
                    <input
                      type="text"
                      placeholder={`Option ${idx + 1}`}
                      value={opt}
                      onChange={(e) => handleOptionChange(idx, e.target.value)}
                      required
                    />
                    <div className={styles.optionButtons}>
                      {questionForm.options.length > 2 && (
                        <button
                          type="button"
                          className={styles.smallBtn}
                          onClick={() => removeOption(idx)}
                        >
                          Remove
                        </button>
                      )}
                      {idx === questionForm.options.length - 1 &&
                        questionForm.options.length < 5 && (
                          <button
                            type="button"
                            className={styles.smallBtn}
                            onClick={addOption}
                          >
                            + Add
                          </button>
                        )}
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.formGroup}>
                <label>Answer *</label>
                <select
                  name="answer"
                  value={questionForm.answer}
                  onChange={handleQuestionChange}
                  required
                >
                  <option value="">Select correct answer</option>
                  {questionForm.options.map((opt, idx) =>
                    opt.trim() ? (
                      <option key={idx} value={opt.trim()}>
                        {opt.trim()}
                      </option>
                    ) : null
                  )}
                </select>
              </div>

              <div className={styles.formGroup}>
                <label>Marks *</label>
                <input
                  type="number"
                  name="marks"
                  min="1"
                  value={questionForm.marks}
                  onChange={handleQuestionChange}
                  required
                />
              </div>

              <button type="submit" className={styles.submitBtn}>
                {addQuestionMutation.isLoading ? "Adding..." : "Add Question"}
              </button>
            </form>

            <button
              className={styles.closeBtn}
              onClick={() => setAddQuestionModalOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* MANAGE QUESTIONS MODAL */}
      {manageQuestionsOpen && selectedQuiz && (
        <div className={styles.modalBackdrop}>
          <div
            className={styles.modalBox}
            style={{ width: "80%", maxHeight: "80vh", overflowY: "auto" }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <h3 className={styles.manageQueHeading}>
                Questions for: "{selectedQuiz.title}"
              </h3>
              <div>
                <button
                  className={styles.closeBtn}
                  onClick={() => {
                    setManageQuestionsOpen(false);
                    setSelectedQuiz(null);
                  }}
                >
                  Close
                </button>
              </div>
            </div>

            {singleQuizQuery.isLoading ? (
              <Loader />
            ) : singleQuizQuery.isError ? (
              <p style={{ color: "red" }}>
                {singleQuizQuery.error?.message || "Failed to load questions"}
              </p>
            ) : questions.length === 0 ? (
              <p>No questions yet for this quiz.</p>
            ) : (
              <div style={{ marginTop: 12 }}>
                {questions.map((q, idx) => (
                  <div
                    key={q._id}
                    style={{
                      border: "1px solid #eee",
                      padding: 12,
                      borderRadius: 8,
                      marginBottom: 10,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                      }}
                    >
                      <div style={{ flex: 1, fontSize: 15 }}>
                        <strong>
                          Q{idx + 1}. {q.question}
                        </strong>
                        <div style={{ marginTop: 8, fontSize: 15 }}>
                          <div>
                            Options:
                            <ul style={{ marginTop: 6 }}>
                              {q.options &&
                                q.options.map((opt, oi) => (
                                  <li key={oi}>{opt}</li>
                                ))}
                            </ul>
                          </div>
                          <div>
                            <strong>Correct Answer:</strong> {q.answer || "-"}
                          </div>
                          <div>
                            <strong>Marks:</strong> {q.marks}
                          </div>
                        </div>
                      </div>

                      <div
                        style={{
                          marginLeft: 12,
                          display: "flex",
                          flexDirection: "column",
                          gap: 8,
                        }}
                      >
                        <button
                          className={styles.viewBtn}
                          onClick={() => {
                            openEditQuestionModal(q);
                          }}
                        >
                          <FiEdit2 />
                        </button>
                        <button
                          className={styles.viewBtn}
                          style={{ background: "#dc3545" }}
                          onClick={() => handleDeleteQuestion(q)}
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* EDIT QUESTION MODAL */}
      {editQuestionModalOpen && selectedQuestion && (
        <div className={styles.modalBackdrop}>
          <div className={styles.modalBox}>
            <h3>Edit Question</h3>
            <form className={styles.form} onSubmit={handleEditQuestionSubmit}>
              <div className={styles.formGroup}>
                <label>Question *</label>
                <textarea
                  name="question"
                  value={editQuestionForm.question}
                  onChange={handleEditQuestionChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>Options (2 - 5) *</label>
                {editQuestionForm.options.map((opt, idx) => (
                  <div key={idx} className={styles.optionRow}>
                    <input
                      type="text"
                      placeholder={`Option ${idx + 1}`}
                      value={opt}
                      onChange={(e) =>
                        handleEditOptionChange(idx, e.target.value)
                      }
                      required
                    />
                    <div className={styles.optionButtons}>
                      {editQuestionForm.options.length > 2 && (
                        <button
                          type="button"
                          className={styles.smallBtn}
                          onClick={() => removeEditOption(idx)}
                        >
                          Remove
                        </button>
                      )}
                      {idx === editQuestionForm.options.length - 1 &&
                        editQuestionForm.options.length < 5 && (
                          <button
                            type="button"
                            className={styles.smallBtn}
                            onClick={addEditOption}
                          >
                            + Add
                          </button>
                        )}
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.formGroup}>
                <label>Answer *</label>
                <select
                  name="answer"
                  value={editQuestionForm.answer}
                  onChange={handleEditQuestionChange}
                  required
                >
                  <option value="">Select correct answer</option>
                  {editQuestionForm.options.map((opt, idx) =>
                    opt.trim() ? (
                      <option key={idx} value={opt.trim()}>
                        {opt.trim()}
                      </option>
                    ) : null
                  )}
                </select>
              </div>

              <div className={styles.formGroup}>
                <label>Marks *</label>
                <input
                  type="number"
                  name="marks"
                  min="1"
                  value={editQuestionForm.marks}
                  onChange={handleEditQuestionChange}
                  required
                />
              </div>

              <button type="submit" className={styles.submitBtn}>
                {updateQuestionMutation.isLoading
                  ? "Updating..."
                  : "Update Question"}
              </button>
            </form>

            <button
              className={styles.closeBtn}
              onClick={() => {
                setEditQuestionModalOpen(false);
                setSelectedQuestion(null);
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherQuizzes;
