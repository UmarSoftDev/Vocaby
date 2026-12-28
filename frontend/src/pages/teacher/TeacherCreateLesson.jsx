import React from "react";
import CreateLessonForm from "../../components/lesson/CreateLessonForm";
import styles from "./TeacherCreateLesson.module.css";

function TeacherCreateLesson() {
  return (
    <div className={styles.pageWrapper}>
      <div className={styles.scrollArea}>
        <CreateLessonForm />
      </div>
    </div>
  );
}

export default TeacherCreateLesson;
