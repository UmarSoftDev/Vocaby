import { useSelector } from "react-redux";
import AdminAnalytics from "./admin/AdminAnalytics";
import TeacherAnalytics from "./teacher/TeacherAnalytics";

export default function AnalyticsIndex() {
  const { user } = useSelector((s) => s.auth);

  if (!user) return null;

  if (user.role === "admin") return <AdminAnalytics />;
  if (user.role === "teacher") return <TeacherAnalytics />;

  return <div>Not authorized</div>;
}
