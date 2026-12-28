import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import styles from "./StudentLeaderboard.module.css";
import { getLeaderboard } from "../../services/leaderboardService";
import Loader from "../../components/Loader";

function StudentLeaderboard() {
  const { token } = useSelector((store) => store.auth);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["leaderboard"],
    queryFn: () => getLeaderboard(token),
  });

  if (isLoading) return <Loader />;
  if (isError)
    return <p className={styles.error}>Failed to load leaderboard.</p>;

  const leaderboard = data?.leaderboard || [];
  const studentProgress = data?.studentProgress || {};

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>🏆 Leaderboard</h2>

      <div className={styles.userRankBox}>
        <p className={styles.userName}>Your Rank: #{studentProgress.rank}</p>
        <p className={styles.user}>Name: {studentProgress.name}</p>
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>Total Points</th>
          </tr>
        </thead>

        <tbody>
          {leaderboard.map((item, index) => (
            <tr key={item._id}>
              <td>#{index + 1}</td>
              <td>{item.user.name}</td>
              <td>{item.totalPoints}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentLeaderboard;
