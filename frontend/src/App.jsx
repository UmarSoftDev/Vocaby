import { useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useDispatch } from "react-redux";

import { action as signUpAction } from "./pages/SignUp";
import { action as signInAction } from "./pages/SignIn";
import { action as forgotPasswordAction } from "./pages/ForgotPassword";
import { action as resetPasswordAction } from "./pages/ResetPassword";

import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import AuthCallback from "./pages/AuthCallback";
import AppLayout from "./components/AppLayout";
import DashBoard from "./pages/DashBoard";

import { loadAuth } from "./utils/auth";
import { setCredentials } from "./features/auth/authSlice";
import PrivateRoute from "./components/PrivateRoute";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import AdminUser from "./pages/admin/AdminUser";

import AdminAnalytics from "./pages/analytics/AdminAnalytics";
import LessonsIndex from "./pages/lessons/LessonIndex";
import TeacherCreateLesson from "./pages/teacher/TeacherCreateLesson";
import TeacherAssignments from "./pages/teacher/TeacherAssignments";

import TeacherAnalytics from "./pages/analytics/TeacherAnalytics";
import { Toaster } from "react-hot-toast";
import StudentExercises from "./pages/student/StudentExercises";
// import StudentProgress from "./pages/student/StudentProgress";
import StudentForum from "./pages/student/StudentForum";
import StudentProfile from "./pages/student/StudentProfile";
import CreateLessonForm from "./components/lesson/CreateLessonForm";
import TeacherAnnouncement from "./pages/teacher/TeacherAnnouncement";
import TeacherMyAnnouncement from "./pages/teacher/TeacherMyAnnouncement";
import StudentAnnouncements from "./pages/student/StudentAnnoucements";
import AdminAssignments from "./pages/admin/AdminAssignments";
import StudentAssignments from "./pages/student/StudentAssignments";
import AdminProfile from "./pages/admin/AdminProfile";
import TeacherCreateQuiz from "./pages/teacher/TeacherCreateQuiz";
import AdminQuiz from "./pages/admin/AdminQuiz";
import StudentQuiz from "./pages/student/StudentQuiz";
import StartQuiz from "./pages/student/StartQuiz";
import StudentProgress from "./pages/student/StudentProgress";
import GenerateCertificate from "./pages/student/GenerateCertificate";
import StudentCertificates from "./pages/student/StudentCertificates";
import TeacherStudentsList from "./pages/teacher/TeacherStudentsList";
import StudentChatPage from "./pages/StudentChatPage";
import TeacherLeaderboard from "./pages/teacher/TeacherLeaderboard";
import StudentLeaderboard from "./pages/student/StudentLeaderboard";

const router = createBrowserRouter([
  {
    path: "/",
    element: <SignIn />,
    action: signInAction,
  },
  {
    path: "/signup",
    element: <SignUp />,
    action: signUpAction,
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
    action: forgotPasswordAction,
  },
  {
    path: "/reset-password",
    element: <ResetPassword />,
    action: resetPasswordAction,
  },
  {
    path: "/auth/callback",
    element: <AuthCallback />,
  },
  {
    element: <AppLayout />,
    children: [
      {
        path: "/dashboard",
        element: (
          <PrivateRoute>
            <DashBoard />
          </PrivateRoute>
        ),
      },

      // ---------- Admin ----------
      {
        path: "/dashboard/users",
        element: (
          <PrivateRoute allowedRole={["admin"]}>
            <AdminUser />
          </PrivateRoute>
        ),
      },

      {
        path: "/dashboard/admin-assignments",
        element: (
          <PrivateRoute allowedRole={["admin"]}>
            <AdminAssignments />
          </PrivateRoute>
        ),
      },

      {
        path: "/dashboard/lessons",
        element: (
          <PrivateRoute allowedRole={["admin", "teacher", "student"]}>
            <LessonsIndex />
          </PrivateRoute>
        ),
      },

      {
        path: "/dashboard/lessons/create-admin",
        element: (
          <PrivateRoute allowedRole={["admin"]}>
            <CreateLessonForm />
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/analytics",
        element: (
          <PrivateRoute allowedRole={["admin"]}>
            <AdminAnalytics />
          </PrivateRoute>
        ),
      },

      {
        path: "/dashboard/adminProfile",
        element: (
          <PrivateRoute allowedRole={["admin"]}>
            <AdminProfile />
          </PrivateRoute>
        ),
      },

      {
        path: "/dashboard/adminQuiz",
        element: (
          <PrivateRoute allowedRole={["admin"]}>
            <AdminQuiz />
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/reports",
        element: (
          <PrivateRoute allowedRole={["admin"]}>
            <TeacherStudentsList />
          </PrivateRoute>
        ),
      },

      // ---------- Teacher ----------
      {
        path: "/dashboard/lessons/create-teacher",
        element: (
          <PrivateRoute allowedRole={["teacher"]}>
            <TeacherCreateLesson />
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/assignments",
        element: (
          <PrivateRoute allowedRole={["teacher"]}>
            <TeacherAssignments />
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/quiz",
        element: (
          <PrivateRoute allowedRole={["teacher"]}>
            <TeacherCreateQuiz />
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/announcements/create",
        element: (
          <PrivateRoute allowedRole={["teacher"]}>
            <TeacherAnnouncement />
            {/* Teacher ke liye Create Announcement tab */}
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/announcements/my",
        element: (
          <PrivateRoute allowedRole={["teacher"]}>
            <TeacherMyAnnouncement />
            {/* Teacher ke liye My Announcements tab (GET API) */}
          </PrivateRoute>
        ),
      },
      // {
      //   path: "/dashboard/students",
      //   element: (
      //     <PrivateRoute allowedRole={["teacher"]}>
      //       <TeacherStudents />
      //     </PrivateRoute>
      //   ),
      // },
      // {
      //   path: "/dashboard/live-sessions",
      //   element: (
      //     <PrivateRoute allowedRole={["teacher"]}>
      //       <TeahcerLiveSessions />
      //     </PrivateRoute>
      //   ),
      // },
      {
        path: "/dashboard/reports-students",
        element: (
          <PrivateRoute allowedRole={["teacher"]}>
            <TeacherStudentsList />
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/teacher-leaderboard",
        element: (
          <PrivateRoute allowedRole={["teacher"]}>
            <TeacherLeaderboard />
          </PrivateRoute>
        ),
      },

      // ---------- Student ----------
      {
        path: "/dashboard/exercises",
        element: (
          <PrivateRoute allowedRole={["student"]}>
            <StudentExercises />
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/student-leaderboard",
        element: (
          <PrivateRoute allowedRole={["student"]}>
            <StudentLeaderboard />
          </PrivateRoute>
        ),
      },

      {
        path: "/dashboard/start-quiz/:quizId",
        element: (
          <PrivateRoute allowedRole={["student"]}>
            <StartQuiz />
          </PrivateRoute>
        ),
      },

      {
        path: "/dashboard/progress",
        element: (
          <PrivateRoute allowedRole={["student"]}>
            <StudentProgress />
          </PrivateRoute>
        ),
      },

      {
        path: "/dashboard/quiz-student",
        element: (
          <PrivateRoute allowedRole={["student"]}>
            <StudentQuiz />
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/forum",
        element: (
          <PrivateRoute allowedRole={["student"]}>
            <StudentForum />
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/profile",
        element: (
          <PrivateRoute allowedRole={["student"]}>
            <StudentProfile />
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/announcements",
        element: (
          <PrivateRoute allowedRole={["student"]}>
            <StudentAnnouncements />
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/assignments/student",
        element: (
          <PrivateRoute allowedRole={["student"]}>
            <StudentAssignments />
          </PrivateRoute>
        ),
      },

      {
        path: "/dashboard/student/my-certificates",
        element: (
          <PrivateRoute allowedRole={["student"]}>
            <StudentCertificates />
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/generate-certificate",
        element: (
          <PrivateRoute allowedRole={["student"]}>
            <GenerateCertificate />
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/students-chats",
        element: (
          <PrivateRoute allowedRole={["student"]}>
            <StudentChatPage />
          </PrivateRoute>
        ),
      },
    ],
  },
]);

function App() {
  const dispatch = useDispatch();

  // for hydrate auth state
  useEffect(() => {
    const { token, user } = loadAuth();
    dispatch(setCredentials({ token, user }));
  }, [dispatch]);

  return (
    <>
      <RouterProvider router={router} />;
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          success: {
            style: {
              backgroundColor: "#4a3aff",
              color: "white",
              fontSize: "10px",
              padding: "10px",
              marginTop: "10px",
            },
          },
          error: {
            duration: 5000,
            background: "#f44336",
            color: "#fff",
            fontSize: "10px",
            padding: "10px",
            marginTop: "10px",
          },
        }}
      />
    </>
  );
}

export default App;
