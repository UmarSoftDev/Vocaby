import { useSelector } from "react-redux";
import AdminMyLessons from "./AdminMyLessons";
// import TeacherMyLessons from "./TeacherMyLessons";
import StudentLessons from "./StudentLesson";

export default function LessonsIndex() {
  const { user } = useSelector((store) => store.auth);

  if (!user) return null;

  if (user.role === "admin") return <AdminMyLessons />;
  // if (user.role === "teacher") return <TeacherMyLessons />;
  if (user.role === "student") return <StudentLessons />;

  return <div>Not authorized</div>;
}
