import React from "react";
import { useSelector } from "react-redux";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import styles from "./AdminQuiz.module.css";

import {
  getAllQuiz,
  approveQuiz,
  rejectQuiz,
} from "../../services/quizServices";
import Loader from "../../components/Loader";

function AdminQuiz() {
  const { token } = useSelector((state) => state.auth);
  const queryClient = useQueryClient();

  // =========== FETCH ALL QUIZZES ===========
  const { data: quizData, isLoading } = useQuery({
    queryKey: ["admin-quizzes"],
    queryFn: () => getAllQuiz(token),
  });

  const quizzes = quizData?.quizzes || [];

  // =========== APPROVE ===========
  const approveMutation = useMutation({
    mutationFn: (id) => approveQuiz(id, token),
    onSuccess: () => {
      toast.success("Quiz approved!");
      queryClient.invalidateQueries(["admin-quizzes"]);
    },
    onError: (err) => toast.error(err?.message),
  });

  // =========== REJECT ===========
  const rejectMutation = useMutation({
    mutationFn: (id) => rejectQuiz(id, token),
    onSuccess: () => {
      toast.success("Quiz rejected!");
      queryClient.invalidateQueries(["admin-quizzes"]);
    },
    onError: (err) => toast.error(err?.message),
  });

  return (
    <div className={styles.container}>
      {/* HEADER */}
      <div className={styles.headerTop}>
        <h2 className={styles.title}>Manage Quizzes</h2>

        <div className={styles.membersInfo}>
          <p>
            Total Quizzes: <span>{quizzes.length}</span>
          </p>
        </div>
      </div>

      {/* LOADER */}
      {isLoading && <Loader />}

      {/* TABLE */}
      {!isLoading && (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Title</th>
                <th>Level</th>
                <th>Category</th>
                <th>Total Marks</th>
                <th>Status</th>
                <th className={styles.actionsCol}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {[...quizzes]
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                .map((quiz) => (
                  <tr key={quiz._id}>
                    <td>{quiz.title}</td>
                    <td>{quiz.level}</td>
                    <td>{quiz.category}</td>
                    <td>{quiz.totalMarks}</td>
                    <td>{quiz.status}</td>

                    <td className={styles.actions}>
                      <button
                        className={styles.iconBtn}
                        onClick={() => approveMutation.mutate(quiz._id)}
                      >
                        Approve
                      </button>

                      <button
                        className={`${styles.iconBtn} ${styles.rejectBtn}`}
                        onClick={() => rejectMutation.mutate(quiz._id)}
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>

          {quizzes.length === 0 && (
            <p className={styles.noResult}>No quizzes found.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default AdminQuiz;
