import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { getAdminDashboard } from "../../services/adminDashBoardService";

import styles from "./AdminDashboard.module.css";
import Loader from "../../components/Loader";

function AminDashboard() {
  const { token } = useSelector((store) => store.auth);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["adminDashboard"],
    queryFn: () => getAdminDashboard(token),
  });

  if (isLoading) return <Loader />;
  if (isError) return <p className={styles.error}>Failed to load dashboard.</p>;

  const { users, lessons, quizzes, assignments } = data || {};

  return (
    <div className={styles.dashboard}>
      <h2 className={styles.title}>Admin Dashboard</h2>

      <div className={styles.cards}>
        {/* Users Card */}
        <div className={styles.card}>
          <h3>Users</h3>
          <p>Total Users: {users?.totalUsers}</p>
          <p>Total Teachers: {users?.totalTeachers}</p>
          <p>Total Students: {users?.totalStudents}</p>
          <p>Recent Users (30 days): {users?.recentUsers}</p>
        </div>

        {/* Lessons Card */}
        <div className={styles.card}>
          <h3>Lessons</h3>
          <p>Total Lessons: {lessons?.totalLessons}</p>
        </div>

        {/* Quizzes Card */}
        <div className={styles.card}>
          <h3>Quizzes</h3>
          <p>Total Quizzes: {quizzes?.totalQuizzes}</p>
          <p>Approved Quizzes: {quizzes?.approvedQuizzes}</p>
        </div>

        {/* Assignments Card */}
        <div className={styles.card}>
          <h3>Assignments</h3>
          <p>Total Assignments: {assignments?.totalAssignments}</p>
          <p>Approved Assignments: {assignments?.approvedAssignments}</p>
        </div>
      </div>
    </div>
  );
}

export default AminDashboard;
