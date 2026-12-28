import { useState } from "react";
import styles from "./EditLessonModel.module.css";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateLesson } from "../../services/lessonServices";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";

function EditLessonModel({ onClose, lesson }) {
  const { token, user } = useSelector((store) => store.auth);
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    title: lesson.title || "",
    level: lesson.level || "",
    category: lesson.category || "",
    description: lesson.description || "",
    url: lesson.url || "",
  });

  console.log(user);

  const { isPending, mutate } = useMutation({
    mutationFn: ({ formData, lessonId }) =>
      updateLesson(token, formData, lessonId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["teacherLessons", user.id],
      });
      toast.success("data update Successfully!!!");
      setFormData({
        title: "",
        level: "",
        category: "",
        description: "",
        url: "",
      });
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
        <h2 className={styles.heading}>Edit Lesson</h2>

        <form className={styles.form}>
          {/* Title */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Title</label>
            <input
              type="text"
              name="title"
              className={styles.input}
              placeholder="Enter lesson title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
            />
          </div>

          {/* Level */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Level</label>
            <select
              name="level"
              className={styles.input}
              value={formData.level}
              onChange={(e) =>
                setFormData({ ...formData, level: e.target.value })
              }
            >
              <option value="">-- Select Level --</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          {/* Category */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Category</label>
            <select
              name="category"
              className={styles.input}
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
            >
              <option value="">-- Select Category --</option>
              <option value="grammar">Grammar</option>
              <option value="vocabulary">Vocabulary</option>
              <option value="speaking">Speaking</option>
              {/* <option value="listening">Listening</option> */}
            </select>
          </div>

          {/* Description */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Description</label>
            <textarea
              name="description"
              rows="4"
              className={styles.textarea}
              placeholder="Write a short description..."
              value={formData.description}
              onChange={
                (e) => setFormData({ ...formData, description: e.target.value }) // ✅ FIXED
              }
            ></textarea>
          </div>

          {/* Media Link */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Video/Audio Link</label>
            <input
              type="url"
              name="url"
              className={styles.input}
              placeholder="https://example.com/video.mp4"
              value={formData.url}
              onChange={(e) =>
                setFormData({ ...formData, url: e.target.value })
              }
            />
          </div>

          {/* Buttons */}
          <div className={styles.btnGroup}>
            <button
              type="submit"
              className={styles.saveBtn}
              onClick={(e) => {
                e.preventDefault();
                mutate({ formData, lessonId: lesson._id });
              }}
              disabled={isPending}
            >
              {isPending ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditLessonModel;
