import { useMutation, useQueryClient } from "@tanstack/react-query";
import styles from "./DeleteUserModel.module.css";

import { useSelector } from "react-redux";
import { deleteUser } from "../services/userServices";
import toast from "react-hot-toast";

function EditUserModal({ isOpen, onClose, user }) {
  const queryClient = useQueryClient();
  const { token } = useSelector((store) => store.auth);

  const { isPending, mutate } = useMutation({
    mutationFn: (userId) => deleteUser(token, userId),
    onSuccess: () => {
      toast.success("user delete successfully!");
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
        <h2 className={styles.heading}>
          Are you sure you want to delete this user?
        </h2>

        {/* Buttons */}
        <div className={styles.btnGroup}>
          <button
            className={styles.saveBtn}
            onClick={() => mutate(user._id)}
            disabled={isPending}
          >
            {isPending ? "Deleting..." : "Delete"}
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
