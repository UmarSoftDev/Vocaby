import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";

import styles from "./AdminUsers.module.css";
import { getAllUsers } from "../../services/userServices";
import Loader from "../../components/Loader";
import { useState } from "react";

import EditUserModal from "../../components/EditUserModel";
import DeleteUserModel from "../../components/DeleteUserModel";
import CreateUserModel from "../../components/CreateUserModel";
import { filterUsers } from "../../utils/filterUsers";

function AdminUsers() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRole, setFilterRole] = useState("");

  const [selectedEditUser, SetSelectedEditUser] = useState(null);
  const [selectedDeleteUser, setSelectedDeleteUser] = useState(null);

  const [isEditModelOpen, setIsEditModelOpen] = useState(false);
  const [isDeleteModelOpen, setIsDeleteModelOpen] = useState(false);
  const [isCreateUserModelOpen, setIsCreateUserModel] = useState(false);

  const { token } = useSelector((store) => store.auth);

  // fetch user
  const { data, isLoading, error } = useQuery({
    queryKey: ["allUsers"],
    // this fucntion always return a promise
    queryFn: () => getAllUsers(token),
  });

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className={styles.error}>Failed to load users: {error.message}</div>
    );
  }

  // hander functions
  function handleUpdate(user) {
    setIsEditModelOpen(true);
    SetSelectedEditUser(user);
  }

  function handleDelete(user) {
    setIsDeleteModelOpen(true);
    setSelectedDeleteUser(user);
  }

  function handleCreateUser() {
    setIsCreateUserModel(true);
  }

  // total teachers
  const totalTeachers = data?.users?.filter(
    (user) => user.role === "teacher"
  ).length;

  // total users without admin
  const usersData = data?.users?.filter((user) => user.role !== "admin") || [];

  // filtered users if exist
  const filterResult = filterUsers(usersData, searchQuery, filterRole);

  return (
    <div className={styles.container}>
      {/* Header Top */}
      <div className={styles.headerTop}>
        <h2 className={styles.title}>Manage Users</h2>
        <div className={styles.headerActions}>
          <button className={styles.createBtn} onClick={handleCreateUser}>
            + Create User
          </button>
          <div className={styles.membersInfo}>
            <p>
              Total Users: <span>{usersData.length}</span>
            </p>
            <p>
              Total Teachers: <span>{totalTeachers}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className={styles.searchFilter}>
        <input
          type="text"
          placeholder="Search by name or email..."
          className={styles.searchInput}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select
          className={styles.filterDropdown}
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
        >
          <option value="">Filter by role</option>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>
      </div>

      {/* Table */}
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Level</th> {/* ✅ New Column */}
              <th className={styles.actionsCol}>Operations</th>
            </tr>
          </thead>
          <tbody>
            {filterResult.map((user) => {
              return (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.level || "N/A"}</td> {/* ✅ Show Level */}
                  <td className={styles.actions}>
                    <button
                      className={styles.iconBtn}
                      onClick={() => handleUpdate(user)}
                    >
                      <FiEdit2 />
                    </button>
                    <button
                      className={styles.iconBtn}
                      onClick={() => handleDelete(user)}
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* If no result */}
        {filterResult.length === 0 && (
          <div className={styles.noResult}>No users found for your search.</div>
        )}

        {/* Model popups*/}
        <EditUserModal
          isOpen={isEditModelOpen}
          onClose={() => setIsEditModelOpen(false)}
          user={selectedEditUser}
        />

        <DeleteUserModel
          isOpen={isDeleteModelOpen}
          onClose={() => setIsDeleteModelOpen(false)}
          user={selectedDeleteUser}
        />

        <CreateUserModel
          isOpen={isCreateUserModelOpen}
          onClose={() => setIsCreateUserModel(false)}
        />
      </div>
    </div>
  );
}

export default AdminUsers;
