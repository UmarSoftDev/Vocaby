import React, { useState, useEffect } from "react";
import styles from "./AdminProfile.module.css";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import { useMutation } from "@tanstack/react-query";
import { updateUser } from "../../services/profileServices";

function AdminProfile() {
  const { token, user: currentUser } = useSelector((store) => store.auth);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    if (currentUser) {
      setFormData({
        name: currentUser.name || "",
        email: currentUser.email || "",
        password: "",
      });
    }
  }, [currentUser]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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

    let updatedData = {
      name: formData.name,
      email: formData.email,
    };

    // Only send password if not empty
    if (formData.password.trim() !== "") {
      updatedData.password = formData.password;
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

        <button type="submit" className={styles.submitBtn}>
          {mutation.isLoading ? "Updating..." : "Update Profile"}
        </button>
      </form>
    </div>
  );
}

export default AdminProfile;
