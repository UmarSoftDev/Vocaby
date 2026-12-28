import React from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import styles from "./AdminAssignments.module.css";

import {
  getAllAssignments,
  approveAssignment,
  rejectAssignment,
} from "../../services/assignmentServices";
import Loader from "../../components/Loader";

function AdminAssignments() {
  const queryClient = useQueryClient();
  const { token } = useSelector((store) => store.auth);

  // GET ALL ASSIGNMENTS
  const { data: assignmentsData, isLoading } = useQuery({
    queryKey: ["assignments"],
    queryFn: () => getAllAssignments(token),
  });

  const assignments = assignmentsData || [];

  // APPROVE MUTATION
  const approveMutation = useMutation({
    mutationFn: (id) => approveAssignment(id, token),
    onSuccess: () => {
      toast.success("Assignment approved!");
      queryClient.invalidateQueries(["assignments"]);
    },
    onError: (err) => toast.error(err?.message),
  });

  // REJECT MUTATION
  const rejectMutation = useMutation({
    mutationFn: (id) => rejectAssignment(id, token),
    onSuccess: () => {
      toast.success("Assignment rejected!");
      queryClient.invalidateQueries(["assignments"]);
    },
    onError: (err) => toast.error(err?.message),
  });

  return (
    <div className={styles.container}>
      <div className={styles.headerTop}>
        <h2 className={styles.title}>Manage Assignments</h2>

        <div className={styles.membersInfo}>
          <p>
            Total Assignments: <span>{assignments.length}</span>
          </p>
        </div>
      </div>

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
                      <button
                        className={styles.iconBtn}
                        onClick={() => approveMutation.mutate(item._id)}
                      >
                        Approve
                      </button>
                      <button
                        className={styles.iconBtn}
                        onClick={() => rejectMutation.mutate(item._id)}
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>

          {assignments.length === 0 && (
            <p className={styles.noResult}>No assignments yet.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default AdminAssignments;
