import { useSelector } from "react-redux";

import AdminDashboard from "./admin/AdminDashboard";

import TeacherMyLessons from "./lessons/AdminMyLessons";
import StudentLessons from "./lessons/StudentLesson";

function Dashboard() {
  const { user } = useSelector((store) => store.auth);

  if (!user) return <p>Loading...</p>;

  if (user.role === "teacher") return <TeacherMyLessons />;
  if (user.role === "admin") return <AdminDashboard />;

  return <StudentLessons />;
}

export default Dashboard;
