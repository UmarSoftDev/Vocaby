import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";

import styles from "./CreateLessonForm.module.css";
import { createLesson } from "../../services/lessonServices";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";

function CreateLessonForm() {
  const { register, handleSubmit, reset } = useForm();
  const queryClient = useQueryClient();
  const { user, token } = useSelector((store) => store.auth);
  console.log(user);

  const { isPending, mutate } = useMutation({
    mutationFn: (formData) => createLesson(token, formData),
    onSuccess: () => {
      toast.success("New Lesson created Successfully!!!");
      // Student list refresh
      queryClient.invalidateQueries({ queryKey: ["studentLessons"] });

      // Teacher list refresh
      queryClient.invalidateQueries({ queryKey: ["teacherLessons", user.id] });
      reset();
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  function onSubmit(formData) {
    console.log(formData);
    mutate(formData);
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.formTitle}>Create New Lesson</h2>

      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        {/* Title */}
        <div className={styles.formGroup}>
          <label className={styles.label}>Title</label>
          <input
            type="text"
            name="title"
            className={styles.input}
            placeholder="Enter lesson title"
            {...register("title")}
          />
          <p className={styles.error}>Error message here</p>
        </div>

        {/* Level */}
        <div className={styles.formGroup}>
          <label className={styles.label}>Level</label>
          <select name="level" className={styles.input} {...register("level")}>
            <option value="">-- Select Level --</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advance">Advance</option>
          </select>
        </div>

        {/* Category */}
        <div className={styles.formGroup}>
          <label className={styles.label}>Category</label>
          <select
            name="category"
            className={styles.input}
            {...register("category")}
          >
            <option value="">-- Select Category --</option>
            <option value="grammar">Grammar</option>
            <option value="vocabulary">Vocabulary</option>
            <option value="speaking">Speaking</option>
            <option value="listening">Listening</option>
            {/* Agar backend allow karta hai to yeh add karna, warna hata do */}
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
            {...register("description")}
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
            {...register("url")}
          />
        </div>

        {/* Submit */}
        <button type="submit" className={styles.submitBtn} disabled={isPending}>
          {isPending ? "Creating..." : "Create Lesson"}
        </button>
      </form>
    </div>
  );
}

export default CreateLessonForm;
