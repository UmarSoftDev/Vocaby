import React from "react";
import styles from "./AppLayout.module.css";
import Sidebar from "./SideBar";
import Header from "./Header";
import Main from "./Main";
import { Outlet } from "react-router-dom";

function AppLayout() {
  return (
    <div className={styles.layout}>
      <Sidebar />

      <div className={styles.contentArea}>
        <Header />
        {/* Main ko flex:1 aur scrollable banayenge */}
        <Main>
          <Outlet />
        </Main>
      </div>
    </div>
  );
}

export default AppLayout;
