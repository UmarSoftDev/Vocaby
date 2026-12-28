import React from "react";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { getSingleProgress } from "../../services/progressServices";

import styles from "./TeacherStudentProgressModal.module.css";
import Loader from "../../components/Loader";

export default function TeacherStudentProgressModal({ student, onClose }) {
  const { token } = useSelector((state) => state.auth);

  const { data: progress, isLoading } = useQuery({
    queryKey: ["progress", student._id],
    queryFn: () => getSingleProgress({ studentId: student._id, token }),
  });

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={onClose}>
          ✕
        </button>

        <h2 className={styles.title}>Progress - {student.name}</h2>

        {isLoading ? (
          <Loader />
        ) : progress ? (
          <div className={styles.content}>
            {/* Basic Info */}
            <div className={styles.section}>
              <h3>Basic Info</h3>
              <p>
                <strong>Level:</strong> {progress?.level || "N/A"}
              </p>
              <p>
                <strong>Total Points:</strong> {progress?.totalPoints ?? 0}
              </p>
              <p>
                <strong>Weekly Points:</strong> {progress?.weeklyPoints ?? 0}
              </p>
              <p>
                <strong>Rank:</strong> {progress?.rank ?? "-"}
              </p>
            </div>

            {/* Completed Lessons */}
            <div className={styles.section}>
              <h3>Completed Lessons</h3>
              {progress?.completedLessons?.length === 0 ? (
                <p>No lessons yet.</p>
              ) : (
                progress.completedLessons.map((l) => (
                  <div key={l._id} className={styles.item}>
                    <strong>{l.title}</strong> — {l.level}
                  </div>
                ))
              )}
            </div>

            {/* Completed Quizzes */}
            <div className={styles.section}>
              <h3>Completed Quizzes</h3>
              {progress?.completedQuizzes?.length === 0 ? (
                <p>No quizzes yet.</p>
              ) : (
                progress.completedQuizzes.map((q) => (
                  <div key={q._id} className={styles.item}>
                    {q.title} — {q.level}
                  </div>
                ))
              )}
            </div>

            {/* Completed Assignments */}
            <div className={styles.section}>
              <h3>Completed Assignments</h3>
              {progress?.completedAssignments?.length === 0 ? (
                <p>No assignments yet.</p>
              ) : (
                progress.completedAssignments.map((a) => (
                  <div key={a._id} className={styles.item}>
                    <strong>{a.title}</strong>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          <p>No progress data available.</p>
        )}
      </div>
    </div>
  );
}
