import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import styles from "./TeacherAnnouncement.module.css";
import { createAnnouncement } from "../../services/announcementServices";
import { Editor } from "@tinymce/tinymce-react";

const TeacherAnnouncement = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [level, setLevel] = useState("beginner");

  const { token } = useSelector((store) => store.auth);

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (announcementData) =>
      createAnnouncement(announcementData, token),
    onSuccess: () => {
      toast.success("Announcement created successfully!");
      setTitle("");
      setContent("");
      setLevel("beginner");
      queryClient.invalidateQueries({ queryKey: ["announcements"] });
    },
    onError: (error) => {
      console.error(error);
      toast.error(error.message || "Error creating announcement");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate({ title, content, level });
  };

  return (
    <div className={styles.container}>
      <div className={styles.headerTop}>
        <h2 className={styles.title}>Create New Announcement</h2>
      </div>

      <form onSubmit={handleSubmit}>
        {/* TITLE */}
        <div className={styles.formGroup}>
          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter announcement title"
            required
            className={styles.inputField}
          />
        </div>

        {/* TINYMCE EDITOR */}
        <div className={styles.formGroup}>
          <label>Content</label>

          <Editor
            apiKey="tbxsefcmux6358u3mvb1zcwmh07bj39syd01nptwj4dlczoy" // ✅ New API Key
            value={content}
            onEditorChange={(newValue) => setContent(newValue)}
            init={{
              height: 300,
              menubar: false,
              plugins: [
                "advlist",
                "autolink",
                "lists",
                "link",
                "image",
                "charmap",
                "preview",
                "anchor",
                "searchreplace",
                "visualblocks",
                "code",
                "fullscreen",
                "insertdatetime",
                "media",
                "table",
                "code",
                "help",
                "wordcount",
              ],
              toolbar:
                "undo redo | bold italic underline | " +
                "alignleft aligncenter alignright alignjustify | " +
                "bullist numlist outdent indent | link image | code",
              content_style:
                "body { font-family:Inter, sans-serif; font-size:14px }",
            }}
            className={styles.editorWrapper}
          />
        </div>

        {/* LEVEL */}
        <div className={styles.formGroup}>
          <label>Level</label>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className={styles.selectField}
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advance">Advance</option>
          </select>
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          className={styles.createBtn}
          disabled={mutation.isLoading}
        >
          {mutation.isLoading ? "Creating..." : "Create Announcement"}
        </button>
      </form>
    </div>
  );
};

export default TeacherAnnouncement;
