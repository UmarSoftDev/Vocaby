import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { deleteLesson } from "../../services/lessonServices";
import toast from "react-hot-toast";

import styles from "./DeleteLessonModel.module.css";

function DeleteLessonModel({ onClose, lesson }) {
  console.log(lesson);
  const queryClient = useQueryClient();
  const { token, user } = useSelector((store) => store.auth);

  const { isPending, mutate } = useMutation({
    mutationFn: (userId) => deleteLesson(token, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["teacherLessons", user.id],
      });
      toast.success("Lesson Delete Successfully!!!");
      onClose();
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        {/* Heading */}
        <h2 className={styles.heading}>
          Are you sure you want to delete this lesson?
        </h2>

        {/* Buttons */}
        <div className={styles.btnGroup}>
          <button
            className={styles.saveBtn}
            onClick={() => mutate(lesson._id)}
            disabled={isPending}
          >
            {isPending ? "Deleting..." : "Delete"}
          </button>
          <button
            className={styles.cancelBtn}
            onClick={onClose}
            disabled={isPending}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteLessonModel;
