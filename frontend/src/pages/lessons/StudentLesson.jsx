import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import styles from "./StudentLessons.module.css";

import { getLesson } from "../../services/lessonServices";
import { filterLessons } from "../../utils/filterLessons";
import { useSelector } from "react-redux";
import Loader from "../../components/Loader";
import LessonDetailsModel from "../../components/lesson/LessonDetailsModel";

function StudentLessons() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLesson, setSelectedLesson] = useState(null);
  const { token } = useSelector((store) => store.auth);

  // Fetch lessons from API
  const {
    data: apiData = {},
    isLoading,
    error,
  } = useQuery({
    queryKey: ["studentLessons"],
    queryFn: () => getLesson(token),
  });

  if (isLoading) return <Loader />;
  if (error) return <p>Error fetching lessons</p>;

  // ✅ Make sure we pass array to filterLessons
  const lessonsArray = Array.isArray(apiData.lessons)
    ? apiData.lessons
    : Array.isArray(apiData)
    ? apiData
    : [];

  const filteredLessons = filterLessons(
    lessonsArray,
    searchTerm,
    selectedCategory
  );

  return (
    <div className={styles.container}>
      {/* Header Top */}
      <div className={styles.headerTop}>
        <h1 className={styles.title}>My Lessons</h1>
        <div className={styles.headerActions}>
          <div className={styles.membersInfo}>
            Total Lessons: <span>{filteredLessons.length}</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className={styles.searchFilter}>
        <input
          type="text"
          placeholder="Search lessons..."
          className={styles.searchInput}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className={styles.filterDropdown}
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="grammar">Grammar</option>
          <option value="vocabulary">Vocabulary</option>
          <option value="listening">Listening</option>
          <option value="speaking">Speaking</option>
        </select>
      </div>

      {/* Lesson Cards */}
      <div className={styles.lessonGrid}>
        {filteredLessons.length === 0 ? (
          <p className={styles.noResult}>No lessons found.</p>
        ) : (
          filteredLessons.map((lesson) => (
            <div
              key={lesson._id}
              className={styles.card}
              onClick={() => setSelectedLesson(lesson)} // <-- open modal on click
            >
              <img
                src={
                  lesson.thumbnail ||
                  (lesson.url && lesson.url.includes("youtube")
                    ? `https://img.youtube.com/vi/${
                        lesson.url.split("v=")[1]?.split("&")[0]
                      }/0.jpg`
                    : "https://picsum.photos/300/180?random=1")
                }
                alt={lesson.title}
              />
              <h3>{lesson.title}</h3>
              <p className={styles.tags}>
                {lesson.level} | {lesson.category}
              </p>
              <p className={styles.desc}>{lesson.description}</p>
            </div>
          ))
        )}
      </div>

      {/* Modal popup */}
      {selectedLesson && (
        <LessonDetailsModel
          lesson={selectedLesson}
          onClose={() => setSelectedLesson(null)}
        />
      )}
    </div>
  );
}

export default StudentLessons;
