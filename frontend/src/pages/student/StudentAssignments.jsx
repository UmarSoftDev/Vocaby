import React, { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import { Editor } from "@tinymce/tinymce-react";
import DOMPurify from "dompurify";
import { useNavigate } from "react-router-dom";

import styles from "./StudentAssignments.module.css";
import {
  getAllAssignments,
  submitAssignment,
} from "../../services/assignmentServices";
import { getMyProgress } from "../../services/progressServices";
import Loader from "../../components/Loader";

function StudentAssignments() {
  const [openModal, setOpenModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [editorContent, setEditorContent] = useState("");
  const [watchedLessons, setWatchedLessons] = useState([]);
  const [editorLoaded, setEditorLoaded] = useState(false);

  const queryClient = useQueryClient();
  const { token } = useSelector((store) => store.auth);
  const navigate = useNavigate();

  // Fetch assignments
  const { data: assignments = [], isLoading: assignmentsLoading } = useQuery({
    queryKey: ["assignments"],
    queryFn: () => getAllAssignments(token),
  });

  // Fetch student's progress
  const { data: progressData, isLoading: progressLoading } = useQuery({
    queryKey: ["progress"],
    queryFn: () => getMyProgress(token),
    onError: (err) => toast.error(err.message),
  });

  // Update watchedLessons state when progressData changes
  useEffect(() => {
    if (progressData?.progress?.completedLessons) {
      setWatchedLessons(progressData.progress.completedLessons);
    }
  }, [progressData]);

  // Load Editor once hidden in page
  useEffect(() => {
    setEditorLoaded(true);
  }, []);

  // Submit assignment mutation
  const submitMutation = useMutation({
    mutationFn: ({ id, content }) => submitAssignment(id, content, token),
    onSuccess: () => {
      toast.success("Assignment submitted!");
      queryClient.invalidateQueries(["assignments"]);
      setOpenModal(false);
      setSelectedAssignment(null);
      setEditorContent("");
    },
    onError: (err) => toast.error(err?.message),
  });

  const handleOpenModal = (assignment) => {
    setSelectedAssignment(assignment);
    setEditorContent(""); // Reset editor content
    setOpenModal(true);
  };

  const handleSubmit = () => {
    if (!editorContent.trim()) {
      return toast.error("Please write your solution before submitting.");
    }

    // Check prerequisite lesson before submitting
    if (
      selectedAssignment.prerequisiteLesson &&
      !watchedLessons.includes(selectedAssignment.prerequisiteLesson._id)
    ) {
      return toast.error(
        "You must watch the prerequisite lesson before submitting this assignment."
      );
    }

    const sanitizedContent = DOMPurify.sanitize(editorContent);
    submitMutation.mutate({
      id: selectedAssignment._id,
      content: sanitizedContent,
    });
  };

  const handleWatchLesson = () => {
    navigate("/dashboard");
  };

  return (
    <div className={styles.container}>
      <div className={styles.headerTop}>
        <h2 className={styles.title}>Assignments</h2>
        <div className={styles.membersInfo}>
          <p>
            Total Assignments: <span>{assignments.length}</span>
          </p>
        </div>
      </div>

      {(assignmentsLoading || progressLoading) && <Loader />}

      {!assignmentsLoading && !progressLoading && (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Title</th>
                <th>Level</th>
                <th>Marks</th>
                <th className={styles.actionsCol}>Status</th>
              </tr>
            </thead>
            <tbody>
              {[...assignments]
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                .map((item) => {
                  const isSubmitted = item.submission?.status === "submitted";

                  return (
                    <tr key={item._id}>
                      <td>{item.title}</td>
                      <td>{item.level}</td>
                      <td>{item.marks}</td>
                      <td className={styles.actions}>
                        {isSubmitted ? (
                          <span className={styles.submitted}>Submitted</span>
                        ) : (
                          <button
                            className={styles.iconBtn}
                            onClick={() => handleOpenModal(item)}
                          >
                            Submit Solution
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>

          {assignments.length === 0 && (
            <p className={styles.noResult}>No assignments yet.</p>
          )}
        </div>
      )}

      {/* Hidden editor to load API first */}
      {editorLoaded && !openModal && (
        <div style={{ display: "none" }}>
          <Editor
            apiKey="tbxsefcmux6358u3mvb1zcwmh07bj39syd01nptwj4dlczoy"
            value=""
            init={{
              height: 0,
              menubar: false,
              plugins: [],
              toolbar: false,
              inline: false,
            }}
          />
        </div>
      )}

      {/* Modal */}
      {openModal && selectedAssignment && (
        <div className={styles.modalBackdrop}>
          <div className={styles.modalBox}>
            <h3>{selectedAssignment.title}</h3>
            <p>{selectedAssignment.description}</p>

            {/* Prerequisite Lesson Info */}
            {selectedAssignment.prerequisiteLesson && (
              <div className={styles.prerequisiteCard}>
                <h4>Prerequisite Lesson</h4>
                <p>
                  <strong>Title:</strong>{" "}
                  {selectedAssignment.prerequisiteLesson.title}
                </p>
                <p>
                  <strong>Category:</strong>{" "}
                  {selectedAssignment.prerequisiteLesson.category}
                </p>
                {!watchedLessons.includes(
                  selectedAssignment.prerequisiteLesson._id
                ) && (
                  <button
                    className={styles.watchLessonBtn}
                    onClick={handleWatchLesson}
                  >
                    Watch Lesson
                  </button>
                )}
              </div>
            )}

            {/* Actual Editor */}
            <Editor
              key={selectedAssignment._id}
              apiKey="tbxsefcmux6358u3mvb1zcwmh07bj39syd01nptwj4dlczoy"
              value={editorContent}
              init={{
                height: 300,
                menubar: true,
                plugins: [
                  "anchor autolink charmap codesample emoticons link lists media searchreplace table visualblocks wordcount",
                ],
                toolbar:
                  "undo redo | bold italic underline | numlist bullist | link table | removeformat",
                inline: false,
                readonly: false,
                content_style: "body { pointer-events: auto !important; }",
                skin: "oxide",
                content_css: "default",
              }}
              onEditorChange={(content) => setEditorContent(content)}
            />

            <div className={styles.modalBtns}>
              <button className={styles.createBtn} onClick={handleSubmit}>
                Submit
              </button>
              <button
                className={styles.closeBtn}
                onClick={() => setOpenModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentAssignments;
