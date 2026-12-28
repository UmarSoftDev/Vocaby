import React, { useState, useEffect } from "react";
import styles from "./StudentProfile.module.css";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import { useMutation } from "@tanstack/react-query";
import { updateUser } from "../../services/profileServices";

function StudentProfile() {
  const { token, user: currentUser } = useSelector((store) => store.auth);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    level: "",
    role: "",
  });

  useEffect(() => {
    if (currentUser) {
      setFormData({
        name: currentUser.name || "",
        email: currentUser.email || "",
        password: "",
        level: currentUser.level || "beginner",
        role: currentUser.role || "student",
      });
    }
  }, [currentUser]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Check role
  const isAdmin = currentUser?.role === "admin";
  const isStudent = currentUser?.role === "student";

  // Mutation
  const mutation = useMutation({
    mutationFn: async (updatedData) => {
      return await updateUser(currentUser.id, updatedData, token);
    },
    onSuccess: () => {
      toast.success("Profile updated successfully!");
    },
    onError: (err) => {
      toast.error(err.message || "Failed to update profile.");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedData = { ...formData };

    if (!updatedData.password) delete updatedData.password;

    // ❌ Student cannot update role but CAN update level
    if (isStudent) {
      delete updatedData.role; // ✔ REMOVE ONLY ROLE
      // Do NOT delete level
    }

    // ❌ Non-admin (like student) cannot update role
    if (!isAdmin && !isStudent) {
      delete updatedData.role;
      delete updatedData.level;
    }

    mutation.mutate(updatedData);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Student Profile & Settings</h1>

      <form className={styles.form} onSubmit={handleSubmit}>
        {/* Name */}
        <label className={styles.label}>
          Name:
          <input
            type="text"
            name="name"
            className={styles.input}
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
        </label>

        {/* Email */}
        <label className={styles.label}>
          Email:
          <input
            type="email"
            name="email"
            className={styles.input}
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
        </label>

        {/* Password */}
        <label className={styles.label}>
          Password:
          <input
            type="password"
            name="password"
            className={styles.input}
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter new password"
          />
        </label>

        {/* LEVEL — Admin + Student both can edit */}
        {(isAdmin || isStudent) && (
          <label className={styles.label}>
            Level:
            <select
              name="level"
              className={styles.input}
              value={formData.level}
              onChange={handleChange}
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advance">Advance</option>
            </select>
          </label>
        )}

        {/* ROLE — Only Admin can edit */}
        {isAdmin && (
          <label className={styles.label}>
            Role:
            <select
              name="role"
              className={styles.input}
              value={formData.role}
              onChange={handleChange}
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="admin">Admin</option>
            </select>
          </label>
        )}

        <button type="submit" className={styles.submitBtn}>
          {mutation.isLoading ? "Updating..." : "Update Profile"}
        </button>
      </form>
    </div>
  );
}

export default StudentProfile;
