import { FaArrowRight } from "react-icons/fa";
import styles from "./ResetPassword.module.css";
import { Form } from "react-router-dom";

const ResetPassword = () => {
  return (
    <div className={styles.container}>
      <div className={`${styles.card} ${styles.slideInRight}`}>
        {/* Left Image Section */}
        <div className={styles.imageWrapper}>
          <img src="/reset-password.png" alt="reset" className={styles.image} />
        </div>

        {/* Right Content Section */}
        <div className={styles.content}>
          <h2 className={styles.title}>Reset Password</h2>
          <p className={styles.subtitle}>
            Enter your new password and confirm it below.
          </p>
          <Form method="POST">
            <input
              type="password"
              placeholder="Enter New Password"
              className={styles.input}
              name="newPassword"
            />
            <input
              type="password"
              placeholder="Confirm Password"
              className={styles.input}
              name="confirmPassword"
            />
            <button className={styles.button}>
              Reset <FaArrowRight />
            </button>
          </Form>
        </div>
      </div>
    </div>
  );
};

export async function action({ request }) {
  //   try {
  //     const formData = await request.formData();
  //     const data = Object.fromEntries(formData);

  //     const result = await handleUpdatePassword(data);
  //     console.log("reset result", result);
  //   } catch (error) {
  //     console.log(error.message);
  //   }

  return null;
}

export default ResetPassword;
