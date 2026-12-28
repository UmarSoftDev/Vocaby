// StudentsList.jsx
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { getAllStudents } from "../../services/progressServices";
import TeacherStudentProgressModal from "./TeacherStudentProgressModal";

import styles from "./TeacherStudentsList.module.css";
import Loader from "../../components/Loader";

export default function TeacherStudentsList() {
  const { token } = useSelector((state) => state.auth);

  const [selectedStudent, setSelectedStudent] = useState(null);

  const { data: students, isLoading } = useQuery({
    queryKey: ["all-students"],
    queryFn: () => getAllStudents(token),
  });

  if (isLoading) return <Loader />;

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>All Students</h2>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Level</th>
            <th>Joined</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students?.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.level}</td>
              <td>{new Date(s.createdAt).toLocaleDateString()}</td>
              <td>
                <button
                  className={styles.viewBtn}
                  onClick={() => setSelectedStudent(s)}
                >
                  View Progress
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* MODAL */}
      {selectedStudent && (
        <TeacherStudentProgressModal
          student={selectedStudent}
          onClose={() => setSelectedStudent(null)}
        />
      )}
    </div>
  );
}
