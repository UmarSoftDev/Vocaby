import { useSelector } from "react-redux";
import styles from "./SideBar.module.css";
import Logo from "./Logo";
import Loader from "./Loader";
import SidebarNav from "./SidebarNav";

function Sidebar() {
  const { user } = useSelector((store) => store.auth);

  if (!user) {
    return <Loader />;
  }

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoWrapper}>
        <Logo />
      </div>
      <nav className={styles.navWrapper}>
        <SidebarNav user={user} />
      </nav>
    </aside>
  );
}

export default Sidebar;
