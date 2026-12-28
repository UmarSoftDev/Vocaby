import { FaArrowRight } from "react-icons/fa";

import styles from "./ForgotPassword.module.css";
import { Form, redirect } from "react-router-dom";
import { handleResetPassword } from "../services/authServices";

const ForgotPassword = () => {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        {/* Left Image Section */}
        <div className={styles.imageWrapper}>
          <img
            src="/forgot-password.jpg"
            alt="forgot"
            className={styles.image}
          />
        </div>

        {/* Right Content Section */}
        <div className={styles.content}>
          <h2 className={styles.title}>Forgot Password?</h2>
          <p className={styles.subtitle}>
            Enter the email address associated with your account.
          </p>
          <Form method="POST">
            <input
              type="email"
              placeholder="Enter Email Address"
              className={styles.input}
              name="email"
              required
            />
            <button className={styles.button}>
              Next <FaArrowRight />
            </button>
          </Form>
        </div>
      </div>
    </div>
  );
};

export async function action({ request }) {
  try {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);

    const result = await handleResetPassword(data);
    console.log(result);

    return redirect("/reset-password");
  } catch (error) {
    console.log(error.message);
  }
}

export default ForgotPassword;
