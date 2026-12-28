import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import styles from "./TeacherMyAnnouncement.module.css";

import toast from "react-hot-toast";
import Loader from "../../components/Loader";
import {
  getAllAnnouncements,
  updateAnnouncement,
  deleteAnnouncement,
} from "../../services/announcementServices";

import { useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { Editor } from "@tinymce/tinymce-react";

const TeacherMyAnnouncement = () => {
  const { token } = useSelector((store) => store.auth);
  const queryClient = useQueryClient();

  const [editData, setEditData] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editLevel, setEditLevel] = useState("Beginner");

  const { data, isLoading, isError } = useQuery({
    queryKey: ["teacherAnnouncements"],
    queryFn: () => getAllAnnouncements(token),
    onError: (err) => {
      toast.error(err.message || "Error fetching announcements");
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }) => updateAnnouncement(id, payload, token),
    onSuccess: () => {
      toast.success("Announcement updated successfully");
      queryClient.invalidateQueries(["teacherAnnouncements"]);
      setEditData(null);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to update announcement");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => deleteAnnouncement(id, token),
    onSuccess: () => {
      toast.success("Announcement deleted successfully");
      queryClient.invalidateQueries(["teacherAnnouncements"]);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to delete announcement");
    },
  });

  if (isLoading) return <Loader />;
  if (isError)
    return <p className={styles.error}>Failed to load announcements</p>;

  const announcements = data?.announcements || [];

  const handleEdit = (ann) => {
    setEditData(ann);
    setEditTitle(ann.title);
    setEditContent(ann.content);
    setEditLevel(ann.level);
  };

  const handleUpdate = () => {
    updateMutation.mutate({
      id: editData._id,
      payload: { title: editTitle, content: editContent, level: editLevel },
    });
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.header}>My Announcements</h2>

      {announcements.length === 0 ? (
        <p className={styles.noData}>No announcements yet.</p>
      ) : (
        <ul className={styles.list}>
          {announcements.map((ann) => (
            <li key={ann._id} className={styles.card}>
              <h3 className={styles.title}>{ann.title}</h3>

              {/* FIX: SHOW HTML PROPERLY */}
              <div
                className={styles.content}
                dangerouslySetInnerHTML={{ __html: ann.content }}
              />

              <span className={styles.level}>Level: {ann.level}</span>

              <div className={styles.actions}>
                <button
                  className={styles.editBtn}
                  onClick={() => handleEdit(ann)}
                >
                  <FiEdit2 /> Edit
                </button>
                <button
                  className={styles.deleteBtn}
                  onClick={() => deleteMutation.mutate(ann._id)}
                >
                  <FiTrash2 /> Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* EDIT FORM */}
      {editData && (
        <div className={styles.editForm}>
          <h3 className={styles.editFormHeading}>Edit Announcement</h3>

          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Title"
            className={styles.editFormHeading}
          />

          {/* TinyMCE Editor for Update */}
          <Editor
            apiKey="99dl5wczzo2tj3ayjtd0k3ky4188xfjno8e3y91ie3dcy5e2"
            value={editContent}
            onEditorChange={(newValue) => setEditContent(newValue)}
            init={{
              height: 250,
              menubar: false,
              plugins: [
                "advlist autolink lists link image charmap preview anchor",
                "searchreplace visualblocks code fullscreen",
                "insertdatetime media table code help wordcount",
              ],
              toolbar:
                "undo redo | bold italic underline | " +
                "alignleft aligncenter alignright alignjustify | " +
                "bullist numlist outdent indent | link image | code",
            }}
          />

          <select
            value={editLevel}
            onChange={(e) => setEditLevel(e.target.value)}
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advance">Advance</option>
          </select>

          <div className={styles.editActions}>
            <button onClick={handleUpdate}>Update</button>
            <button onClick={() => setEditData(null)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherMyAnnouncement;
