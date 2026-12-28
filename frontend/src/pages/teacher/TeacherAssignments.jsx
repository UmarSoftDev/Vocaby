import React, { useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";

import styles from "./TeacherAssignments.module.css";

import {
  createAssignment,
  updateAssignment,
  deleteAssignment,
  getAllAssignments,
  getMyLessons,
  getAllSubmissions,
  markSubmission,
} from "../../services/assignmentServices";
import Loader from "../../components/Loader";

function TeacherAssignments() {
  const [openModal, setOpenModal] = useState(null);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [subModalOpen, setSubModalOpen] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [markModalOpen, setMarkModalOpen] = useState(false);

  const queryClient = useQueryClient();
  const { token } = useSelector((store) => store.auth);

  // ---------------- GET ASSIGNMENTS ----------------
  const { data: assignments = [], isLoading } = useQuery({
    queryKey: ["assignments"],
    queryFn: () => getAllAssignments(token),
  });

  // ---------------- GET LESSONS ----------------
  const { data: lessonsData } = useQuery({
    queryKey: ["my-lessons"],
    queryFn: () => getMyLessons(token),
  });
  const lessons = lessonsData?.lessons || [];

  // ---------------- GET SUBMISSIONS ----------------
  const {
    data: subsData = { submissions: [], assignment: {}, count: 0 },
    isLoading: subsLoading,
  } = useQuery({
    queryKey: ["submissions", selectedAssignment?._id],
    queryFn: () =>
      selectedAssignment
        ? getAllSubmissions(selectedAssignment._id, token)
        : [],
    enabled: !!selectedAssignment && subModalOpen,
  });

  const submissions = subsData?.submissions || [];
  const fetchedAssignment = subsData?.assignment || {};
  const submissionCount = subsData?.count || 0;

  // ---------------- CREATE / UPDATE / DELETE / MARK MUTATIONS ----------------
  const createMutation = useMutation({
    mutationFn: (data) => createAssignment(data, token),
    onSuccess: () => {
      toast.success("Assignment created!");
      queryClient.invalidateQueries(["assignments"]);
      setOpenModal(null);
    },
    onError: (err) => toast.error(err?.message),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => updateAssignment(id, data, token),
    onSuccess: () => {
      toast.success("Assignment updated!");
      queryClient.invalidateQueries(["assignments"]);
      setOpenModal(null);
    },
    onError: (err) => toast.error(err?.message),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => deleteAssignment(id, token),
    onSuccess: () => {
      toast.success("Assignment deleted!");
      queryClient.invalidateQueries(["assignments"]);
      setDeleteId(null);
    },
    onError: (err) => toast.error(err?.message),
  });

  const markMutation = useMutation({
    mutationFn: ({ submissionId, marks, feedback }) =>
      markSubmission(submissionId, { marks, feedback }, token),

    onSuccess: () => {
      toast.success("Submission marked!");

      queryClient.refetchQueries(["submissions", selectedAssignment?._id]);
      setMarkModalOpen(false);
      setSelectedSubmission(null);
    },

    onError: (err) => toast.error(err?.message),
  });

  // ---------------- FORM HANDLERS ----------------
  const handleCreateSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);

    const newAssignment = {
      title: form.get("title"),
      description: form.get("description"),
      level: form.get("level"),
      question: form.get("question"),
      marks: Number(form.get("marks")),
      prerequisiteLesson: form.get("prerequisite") || null,
    };

    createMutation.mutate(newAssignment);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);

    const updated = {
      title: form.get("title"),
      description: form.get("description"),
      level: form.get("level"),
      question: form.get("question"),
      marks: Number(form.get("marks")),
      prerequisiteLesson: form.get("prerequisite") || null,
    };

    updateMutation.mutate({ id: selectedAssignment._id, data: updated });
  };

  const handleMarkSubmit = (e) => {
    e.preventDefault();

    const form = new FormData(e.target);
    const marks = Number(form.get("marks"));
    const feedback = form.get("feedback") || "";

    markMutation.mutate({
      submissionId: selectedSubmission._id,
      marks,
      feedback,
    });
  };

  const handleCloseModal = () => {
    setOpenModal(null);
    setSelectedAssignment(null);
  };

  return (
    <div className={styles.container}>
      {/* HEADER */}
      <div className={styles.headerTop}>
        <h2 className={styles.title}>Manage Assignments</h2>
        <button
          className={styles.createBtn}
          onClick={() => setOpenModal("create")}
        >
          + Create Assignment
        </button>
      </div>

      {/* ASSIGNMENTS TABLE */}
      {isLoading && <Loader />}
      {!isLoading && (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Title</th>
                <th>Level</th>
                <th>Marks</th>
                <th>Status</th>
                <th className={styles.actionsCol}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {[...assignments]
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                .map((item) => (
                  <tr key={item._id}>
                    <td>{item.title}</td>
                    <td>{item.level}</td>
                    <td>{item.marks}</td>
                    <td>{item.status}</td>

                    <td className={styles.actions}>
                      {/* EDIT BUTTON */}
                      <button
                        className={styles.iconBtn}
                        onClick={() => {
                          setSelectedAssignment(item);
                          setOpenModal("edit");
                        }}
                      >
                        <FiEdit2 />
                      </button>

                      {/* DELETE BUTTON */}
                      <button
                        className={styles.iconBtn}
                        onClick={() => setDeleteId(item._id)}
                      >
                        <FiTrash2 />
                      </button>

                      {/* VIEW SUBMISSIONS BUTTON */}
                      <button
                        className={styles.viewBtn}
                        onClick={() => {
                          setSelectedAssignment(item);
                          setSubModalOpen(true);
                        }}
                      >
                        View Submissions
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>

          {assignments.length === 0 && (
            <p style={{ textAlign: "center", padding: 15 }}>
              No assignments yet.
            </p>
          )}
        </div>
      )}

      {/* CREATE MODAL */}
      {openModal === "create" && (
        <div className={styles.modalBackdrop}>
          <div className={styles.modalBox}>
            <h3 className={styles.createAssiHeading}>Create Assignment</h3>
            <form className={styles.form} onSubmit={handleCreateSubmit}>
              <input name="title" placeholder="Title" required />
              <textarea name="description" placeholder="Description" />
              <select name="level" required>
                <option value="">Select Level</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
              <textarea name="question" placeholder="Question" required />
              <input
                type="number"
                name="marks"
                placeholder="Marks (0 - 25)"
                min="0"
                max="25"
                required
              />
              <select name="prerequisite">
                <option value="">No prerequisite</option>
                {lessons.map((lesson) => (
                  <option key={lesson._id} value={lesson._id}>
                    {lesson.title}
                  </option>
                ))}
              </select>
              <button className={styles.createBtn}>Create</button>
            </form>
            <button className={styles.closeBtn} onClick={handleCloseModal}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {openModal === "edit" && selectedAssignment && (
        <div className={styles.modalBackdrop}>
          <div className={styles.modalBox}>
            <h3 className={styles.editAssModelHeading}>Edit Assignment</h3>
            <form className={styles.form} onSubmit={handleEditSubmit}>
              <input
                name="title"
                defaultValue={selectedAssignment.title}
                required
              />
              <textarea
                name="description"
                defaultValue={selectedAssignment.description}
              />
              <select name="level" defaultValue={selectedAssignment.level}>
                <option value="">Select Level</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
              <textarea
                name="question"
                defaultValue={selectedAssignment.question}
                required
              />
              <input
                type="number"
                name="marks"
                min="0"
                max="25"
                defaultValue={selectedAssignment.marks}
              />
              <select
                name="prerequisite"
                defaultValue={selectedAssignment.prerequisiteLesson || ""}
              >
                <option value="">No prerequisite</option>
                {lessons.map((lesson) => (
                  <option key={lesson._id} value={lesson._id}>
                    {lesson.title}
                  </option>
                ))}
              </select>
              <button className={styles.createBtn}>Update</button>
            </form>
            <button className={styles.closeBtn} onClick={handleCloseModal}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* DELETE MODAL */}
      {deleteId && (
        <div className={styles.deleteBackdrop}>
          <div className={styles.deleteModalBox}>
            <h3>Delete Assignment?</h3>
            <p>This will also delete all submissions. Are you sure?</p>
            <div className={styles.deleteActions}>
              <button
                className={styles.cancelDeleteBtn}
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </button>
              <button
                className={styles.confirmDeleteBtn}
                onClick={() => deleteMutation.mutate(deleteId)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUBMISSIONS MODAL */}
      {subModalOpen && selectedAssignment && (
        <div className={styles.modalBackdrop}>
          <div className={styles.detailModal}>
            <h3 className={styles.viewSubmissionHeading}>
              Submissions for: {fetchedAssignment?.title}
            </h3>
            <p className={styles.viewSubmissionTotalSub}>
              <strong>Total Submissions:</strong> {submissionCount}
            </p>
            {subsLoading && <Loader />}
            {!subsLoading && submissions.length === 0 && (
              <p>No submissions found.</p>
            )}
            {!subsLoading &&
              submissions.length > 0 &&
              submissions.map((s) => (
                <div key={s._id} className={styles.subCard}>
                  <p>
                    <strong>Student:</strong> {s?.student?.name}
                  </p>
                  <p>
                    <strong>Submitted At:</strong>{" "}
                    {new Date(s.createdAt).toLocaleString()}
                  </p>
                  <p>
                    <strong>Status:</strong> {s.status}
                  </p>
                  <p>
                    <strong>Marks / Result:</strong>{" "}
                    {s.result !== null ? s.result : "Not checked yet"}
                  </p>
                  {s.feedback && (
                    <p>
                      <strong>Feedback:</strong> {s.feedback}
                    </p>
                  )}
                  <div className={styles.subContent}>
                    <strong>Submission Content:</strong>
                    <div
                      className={styles.htmlContent}
                      dangerouslySetInnerHTML={{ __html: s.content }}
                    />
                  </div>
                  <button
                    className={styles.markBtn}
                    onClick={() => {
                      setSelectedSubmission(s);
                      setMarkModalOpen(true);
                    }}
                  >
                    Mark Submission
                  </button>
                </div>
              ))}
            <button
              className={styles.closeBtn}
              onClick={() => setSubModalOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* MARK SUBMISSION MODAL */}
      {markModalOpen && selectedSubmission && (
        <div className={styles.modalBackdrop}>
          <div className={styles.modalBox}>
            <h3>Mark Submission</h3>
            <form className={styles.form} onSubmit={handleMarkSubmit}>
              <label>
                Marks (required):
                <input type="number" name="marks" required />
              </label>
              <label>
                Feedback (optional):
                <textarea name="feedback" />
              </label>
              <button type="submit" className={styles.createBtn}>
                Submit
              </button>
            </form>
            <button
              className={styles.closeBtn}
              onClick={() => setMarkModalOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TeacherAssignments;
