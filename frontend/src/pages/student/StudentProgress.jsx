import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import Loader from "../../components/Loader";

import styles from "./StudentProgress.module.css";
import { getMyProgress } from "../../services/progressServices";

function StudentProgress() {
  const { token } = useSelector((state) => state.auth);

  // -------- Fetch Progress --------
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["my-progress"],
    queryFn: () => getMyProgress(token),
    enabled: !!token,
  });

  if (isLoading) return <Loader />;
  if (isError)
    return (
      <p className={styles.error}>
        {error.message || "Error loading progress"}
      </p>
    );

  const progress = data?.progress;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>My Progress</h1>

      {/* ---- Level & Rank ---- */}
      <div className={styles.topStats}>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Level</h3>
          <p className={styles.cardValue}>{progress?.level}</p>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Rank</h3>
          <p className={styles.cardValue}>#{progress?.rank}</p>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Total Points</h3>
          <p className={styles.cardValue}>{progress?.totalPoints}</p>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Weekly Points</h3>
          <p className={styles.cardValue}>{progress?.weeklyPoints}</p>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Permanent Points</h3>
          <p className={styles.cardValue}>{progress?.permanentPoints}</p>
        </div>
      </div>

      {/* ---- Completed Stats ---- */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Completed Activities</h2>

        <div className={styles.listContainer}>
          <div className={styles.listBox}>
            <h3 className={styles.listHeading}>Lessons</h3>
            <p className={styles.count}>{progress?.completedLessons?.length}</p>
          </div>

          <div className={styles.listBox}>
            <h3 className={styles.listHeading}>Quizzes</h3>
            <p className={styles.count}>{progress?.completedQuizzes?.length}</p>
          </div>

          <div className={styles.listBox}>
            <h3 className={styles.listHeading}>Assignments</h3>
            <p className={styles.count}>
              {progress?.completedAssignments?.length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentProgress;
