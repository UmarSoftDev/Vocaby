// SidebarNav.jsx
import { NavLink } from "react-router-dom";
import styles from "./SidebarNav.module.css";
import {
  HiHome,
  HiUsers,
  HiBookOpen,
  HiChartBar,
  HiPlus,
  HiClipboard,
  HiChat,
  HiUser,
  HiCollection,
  HiSpeakerphone,
  HiBadgeCheck,
  HiChatAlt2, // Announcement ke liye icon
} from "react-icons/hi";

import { MdQuiz } from "react-icons/md";
import { FaFire } from "react-icons/fa";

function SidebarNav({ user }) {
  return (
    <nav className={styles.nav}>
      <NavLink
        to="/dashboard"
        end
        className={({ isActive }) =>
          isActive ? `${styles.link} ${styles.active}` : styles.link
        }
      >
        <HiHome className={styles.icon} /> Home
      </NavLink>

      {/* Admin Links */}
      {user?.role === "admin" && (
        <>
          <NavLink
            to="/dashboard/users"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiUsers className={styles.icon} /> Users
          </NavLink>

          {/* Admin Assignments Approval Tab */}
          <NavLink
            to="/dashboard/admin-assignments"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiClipboard className={styles.icon} /> Assignments Approval
          </NavLink>

          <NavLink
            to="/dashboard/adminQuiz"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
            end
          >
            <MdQuiz className={styles.icon} /> Quizzes Approval
          </NavLink>

          <NavLink
            to="/dashboard/lessons"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
            end
          >
            <HiBookOpen className={styles.icon} /> Lessons
          </NavLink>

          <NavLink
            to="/dashboard/lessons/create-admin"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiBookOpen className={styles.icon} /> Create Lesson
          </NavLink>

          <NavLink
            to="/dashboard/analytics"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiChartBar className={styles.icon} /> Leaderboard
          </NavLink>

          <NavLink
            to="/dashboard/reports"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiClipboard className={styles.icon} /> Students Progress
          </NavLink>

          <NavLink
            to="/dashboard/adminProfile"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiUser className={styles.icon} /> Profile
          </NavLink>
        </>
      )}

      {/* Teacher Links */}
      {user?.role === "teacher" && (
        <>
          {/* <NavLink
            to="/dashboard/lessons"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
            end
          >
            <HiBookOpen className={styles.icon} /> My Lessons
          </NavLink> */}

          <NavLink
            to="/dashboard/quiz"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
            end
          >
            <MdQuiz className={styles.icon} /> Quizzes
          </NavLink>

          <NavLink
            to="/dashboard/lessons/create-teacher"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiPlus className={styles.icon} /> Create Lesson
          </NavLink>

          {/* Teacher Announcement Tabs */}
          <NavLink
            to="/dashboard/announcements/create"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiSpeakerphone className={styles.icon} /> Create Announcement
          </NavLink>

          <NavLink
            to="/dashboard/announcements/my"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiSpeakerphone className={styles.icon} /> My Announcements
          </NavLink>

          <NavLink
            to="/dashboard/assignments"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiClipboard className={styles.icon} /> Assignments
          </NavLink>
          <NavLink
            to="dashboard/teacher-leaderboard"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiClipboard className={styles.icon} /> Leaderboard
          </NavLink>
          <NavLink
            to="/dashboard/reports-students"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiClipboard className={styles.icon} /> Students Progress
          </NavLink>
        </>
      )}

      {/* Student Links */}
      {user?.role === "student" && (
        <>
          {/* <NavLink
            to="/dashboard/lessons"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiBookOpen className={styles.icon} /> Lessons
          </NavLink> */}
          <NavLink
            to="/dashboard/assignments/student"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiClipboard className={styles.icon} /> Assignments
          </NavLink>

          <NavLink
            to="/dashboard/quiz-student"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiCollection className={styles.icon} /> Quizes
          </NavLink>

          {/* Student Announcement Tab */}
          <NavLink
            to="/dashboard/announcements"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiSpeakerphone className={styles.icon} /> Announcements
          </NavLink>

          <NavLink
            to="/dashboard/progress"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <FaFire className={styles.icon} /> My Progress
          </NavLink>

          <NavLink
            to="/dashboard/students-chats"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiChatAlt2 className={styles.icon} />
            Chat
          </NavLink>
          <NavLink
            to="/dashboard/student-leaderboard"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiChartBar className={styles.icon} />
            Leaderboard
          </NavLink>

          <NavLink
            to="/dashboard/student/my-certificates"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiBadgeCheck className={styles.icon} /> My Certificates
          </NavLink>
          <NavLink
            to="/dashboard/generate-certificate"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiBadgeCheck className={styles.icon} /> Generate Certificate
          </NavLink>

          <NavLink
            to="/dashboard/profile"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <HiUser className={styles.icon} /> Profile
          </NavLink>
        </>
      )}
    </nav>
  );
}

export default SidebarNav;
