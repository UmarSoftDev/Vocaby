import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import styles from "./StudentAnnouncements.module.css";

import toast from "react-hot-toast";
import { getAllAnnouncements } from "../../services/announcementServices";
import Loader from "../../components/Loader";

const StudentAnnouncements = () => {
  const { token } = useSelector((store) => store.auth);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["teacherAnnouncements"],
    queryFn: () => getAllAnnouncements(token),
    onError: (err) => {
      toast.error(err.message || "Error fetching announcements");
    },
  });

  if (isLoading) return <Loader />;
  if (isError)
    return <p className={styles.error}>Failed to load announcements</p>;

  const announcements = data?.announcements || [];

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
              <p className={styles.content}>{ann.content}</p>
              <span className={styles.level}>Level: {ann.level}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StudentAnnouncements;
