import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import styles from "./StudentQuiz.module.css";
import { getAllQuiz } from "../../services/quizServices";
import { getMyProgress } from "../../services/progressServices";
import Loader from "../../components/Loader";

function StudentQuiz() {
  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [showPopup, setShowPopup] = useState(false);
  const [selectedQuizId, setSelectedQuizId] = useState(null);
  const [selectedPrereq, setSelectedPrereq] = useState(null);
  const [isLessonCompleted, setIsLessonCompleted] = useState(true); // NEW

  const {
    data: quizData,
    isLoading: quizLoading,
    isError: quizError,
    error: quizErr,
  } = useQuery({
    queryKey: ["all-quizzes-simple"],
    queryFn: () => getAllQuiz(token),
    enabled: !!token,
  });

  const {
    data: progressData,
    isLoading: progressLoading,
    isError: progressError,
    error: progressErr,
  } = useQuery({
    queryKey: ["my-progress"],
    queryFn: () => getMyProgress(token),
    enabled: !!token,
  });

  if (quizLoading || progressLoading) return <Loader />;
  if (quizError) return <p className={styles.error}>{quizErr.message}</p>;
  if (progressError)
    return <p className={styles.error}>{progressErr.message}</p>;

  const completedQuizIds = progressData?.progress?.completedQuizzes || [];

  const completedLessons = progressData?.progress?.completedLessons || [];

  // ---------------- OPEN POPUP ----------------
  const handleStartClick = (quiz) => {
    setSelectedQuizId(quiz._id);

    if (quiz.prerequisiteLesson) {
      setSelectedPrereq(quiz.prerequisiteLesson);

      // Check lesson completed?
      const lessonCompleted = completedLessons.includes(
        quiz.prerequisiteLesson._id
      );

      setIsLessonCompleted(lessonCompleted);
    } else {
      setSelectedPrereq(null);
      setIsLessonCompleted(true);
    }

    setShowPopup(true);
  };

  // ---------------- CONTINUE BUTTON ----------------
  const goToQuiz = () => {
    if (!isLessonCompleted) {
      toast.error("Please complete the prerequisite lesson first!");
      return;
    }
    navigate(`/dashboard/start-quiz/${selectedQuizId}`);
  };

  return (
    <>
      <div className={styles.container}>
        <h2 className={styles.title}>All Quizzes</h2>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Category</th>
              <th>Total Marks</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {quizData?.quizzes?.length === 0 ? (
              <tr>
                <td colSpan="5" className={styles.noData}>
                  No quizzes found.
                </td>
              </tr>
            ) : (
              quizData.quizzes.map((quiz) => {
                const isSubmitted = completedQuizIds.includes(quiz._id);

                return (
                  <tr key={quiz._id}>
                    <td>{quiz.title}</td>
                    <td>{quiz.description}</td>
                    <td>{quiz.category}</td>
                    <td>{quiz.totalMarks}</td>

                    <td>
                      {isSubmitted ? (
                        <span style={{ color: "green", fontWeight: 600 }}>
                          Submitted
                        </span>
                      ) : (
                        <button
                          className={styles.startBtn}
                          onClick={() => handleStartClick(quiz)}
                        >
                          Start Quiz
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* ---------------- POPUP ---------------- */}
      {showPopup && (
        <div
          className={styles.modalOverlay}
          onClick={() => setShowPopup(false)}
        >
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ marginBottom: "15px" }}>Prerequisite Lesson</h2>

            {selectedPrereq ? (
              <>
                <p>
                  <strong>Lesson Name:</strong> {selectedPrereq.title}
                </p>

                <p style={{ marginTop: "8px" }}>
                  <strong>Category:</strong> {selectedPrereq.category}
                </p>

                <Link
                  to="/dashboard"
                  style={{
                    display: "inline-block",
                    marginTop: "12px",
                    color: "#4f46e5",
                    fontWeight: "600",
                  }}
                >
                  Watch Lesson Video
                </Link>

                {!isLessonCompleted && (
                  <p
                    style={{ color: "red", marginTop: "10px", fontWeight: 600 }}
                  >
                    Please complete this lesson first!
                  </p>
                )}
              </>
            ) : (
              <p style={{ color: "gray" }}>No prerequisite lesson found.</p>
            )}

            <button
              className={styles.startBtn}
              style={{
                marginTop: "20px",
                backgroundColor: isLessonCompleted ? "#4f46e5" : "gray",
                cursor: isLessonCompleted ? "pointer" : "not-allowed",
              }}
              onClick={goToQuiz}
              disabled={!isLessonCompleted}
            >
              Continue to Quiz
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default StudentQuiz;
