import { useQuery } from "@tanstack/react-query";
import { FiEdit2, FiTrash2, FiEye } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

import styles from "./TeacherMyLessons.module.css";
import Loader from "../../components/Loader";
import { useSelector } from "react-redux";
import { getLesson } from "../../services/lessonServices";
import EditLessonModal from "../../components/lesson/EditLessonModel";
import DeleteLessonModel from "../../components/lesson/DeleteLessonModel";
import LessonDetailsModel from "../../components/lesson/LessonDetailsModel";

function TeacherMyLessons() {
  const [openModal, setOpenModal] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);

  const navigate = useNavigate();

  const {
    token,
    user: { id: teacherId },
  } = useSelector((store) => store.auth);

  const { data, isLoading, error } = useQuery({
    queryKey: ["teacherLessons", teacherId],
    // this fucntion always return a promise
    queryFn: () => getLesson(token),
  });

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className={styles.error}>Failed to load users: {error.message}</div>
    );
  }

  console.log(data);

  return (
    <div className={styles.container}>
      {/* Header Top */}
      <div className={styles.headerTop}>
        <h2 className={styles.title}>Manage Lessons</h2>
        <div className={styles.headerActions}>
          <button
            className={styles.createBtn}
            onClick={() => navigate("/dashboard/lessons/create-teacher")}
          >
            + Create Lesson
          </button>
          <div className={styles.membersInfo}>
            <p>
              Total Lessons: <span>{data.count}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className={styles.searchFilter}>
        <input
          type="text"
          placeholder="Search by title..."
          className={styles.searchInput}
        />
        <select className={styles.filterDropdown}>
          <option value="">Filter by category</option>
          <option value="math">Math</option>
          <option value="science">Science</option>
        </select>
      </div>

      {/* Table */}
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Level</th>
              <th>Category</th>
              <th className={styles.actionsCol}>Action</th>
            </tr>
          </thead>
          <tbody>
            {data?.lessons.map((lesson) => {
              return (
                <tr key={lesson._id}>
                  <td>{lesson.title}</td>
                  <td>{lesson.level}</td>
                  <td>{lesson.category}</td>
                  <td className={styles.actions}>
                    <button
                      className={styles.iconBtn}
                      onClick={() => {
                        setSelectedLesson(lesson);
                        setOpenModal("edit");
                      }}
                    >
                      <FiEdit2 />
                    </button>
                    <button
                      className={styles.iconBtn}
                      onClick={() => {
                        setSelectedLesson(lesson);
                        setOpenModal("delete");
                      }}
                    >
                      <FiTrash2 />
                    </button>
                    <button
                      className={styles.iconBtn}
                      onClick={() => {
                        setSelectedLesson(lesson);
                        setOpenModal("view");
                      }}
                    >
                      <FiEye />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* No Result */}
        {data.lessons.length === 0 && (
          <div className={styles.noResult}>
            No lessons found for your search.
          </div>
        )}
      </div>

      {/* Modals */}
      {openModal === "edit" && (
        <EditLessonModal
          onClose={() => {
            setOpenModal(null);
            setSelectedLesson(null);
          }}
          lesson={selectedLesson}
        />
      )}

      {openModal === "delete" && (
        <DeleteLessonModel
          onClose={() => {
            setOpenModal(null);
            setSelectedLesson(null);
          }}
          lesson={selectedLesson}
        />
        // <DeleteLessonConfirm />
      )}

      {openModal === "view" && (
        <LessonDetailsModel
          onClose={() => {
            setOpenModal(null);
            setSelectedLesson(null);
          }}
          lesson={selectedLesson}
        />
      )}
    </div>
  );
}

export default TeacherMyLessons;
