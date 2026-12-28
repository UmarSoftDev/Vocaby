import { useEffect, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import styles from "./EditUserModel.module.css";
import { updateUserRole } from "../services/userServices";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";

function EditUserModal({ isOpen, onClose, user }) {
  const { token } = useSelector((store) => store.auth);
  const [showPassword, setShowPassword] = useState(false);
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    level: "",
    role: "",
  });

  useEffect(() => {
    setFormData({
      name: user?.name || "",
      email: user?.email || "",
      password: "",
      level: user?.level || "",
      role: user?.role || "",
    });
  }, [user]);

  const { isPending, mutate } = useMutation({
    mutationFn: (newRole) => updateUserRole(user._id, token, newRole),
    onSuccess: () => {
      toast.success("user edit successfully!");
      queryClient.invalidateQueries({
        queryKey: ["allUsers"],
      });
      onClose();
    },

    onError: (err) => {
      toast.error(err.message);
    },
  });

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        {/* Heading */}
        <h2 className={styles.heading}>Edit User Information</h2>

        {/* Name */}
        <input
          name="name"
          type="text"
          placeholder="Name"
          className={styles.input}
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />

        {/* Email */}
        <input
          name="email"
          type="email"
          placeholder="Email"
          className={styles.input}
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />

        {/* Password with Eye toggle */}
        <div className={styles.passwordWrapper}>
          <input
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className={styles.input}
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />
          <span
            className={styles.eyeIcon}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        {/* Level dropdown */}
        <select
          className={styles.input}
          name="level"
          value={formData.level}
          onChange={(e) => setFormData({ ...formData, level: e.target.value })}
        >
          <option value="">Select Level</option>

          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advance">Advance</option>
        </select>

        {/* Role dropdown */}
        <select
          className={styles.input}
          name="role"
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
        >
          <option value="">Select Role</option>
          <option value="teacher">Teacher</option>
          <option value="student">Student</option>
        </select>

        {/* Buttons */}
        <div className={styles.btnGroup}>
          <button
            className={styles.saveBtn}
            onClick={() => mutate(formData)}
            disabled={isPending}
          >
            {isPending ? "Saving..." : "Save"}
          </button>
          <button
            className={styles.cancelBtn}
            onClick={onClose}
            disabled={isPending}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditUserModal;
