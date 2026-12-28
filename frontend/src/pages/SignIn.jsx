import { useState } from "react";
import {
  Form,
  Link,
  redirect,
  useLocation,
  useNavigation,
} from "react-router-dom";
import { FaFacebook, FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

import styles from "./SignIn.module.css";
import {
  handleFacebookSignIn,
  handleGoogleSignIn,
} from "../services/authServices";
import { signInUser } from "../services/apiSignIn";

export default function Signin() {
  const [showPass, setShowPass] = useState(false);
  const { state } = useNavigation();

  const isSubmitting = state === "submitting";
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const userEmail = params.get("email");

  return (
    <div className={styles.container}>
      {/* Left Side - Form Section */}
      <div className={styles.left}>
        <h2>Sign in to Your Account</h2>

        {/* Google Button */}
        <button
          className={`${styles.socialBtn} ${styles.googleBtn}`}
          onClick={handleGoogleSignIn}
        >
          <FcGoogle className={styles.btnIcon} /> Continue with Google
        </button>

        {/* Facebook Button */}
        <button
          className={`${styles.socialBtn} ${styles.fbBtn}`}
          onClick={handleFacebookSignIn}
        >
          <FaFacebook className={styles.btnIcon} /> Continue with Facebook
        </button>

        <div className={styles.divider}>or</div>

        {/* Form */}
        <Form className={styles.form} method="POST">
          <label>Email address</label>
          <input
            type="email"
            placeholder="Enter your email"
            name="email"
            defaultValue={userEmail ? `${userEmail}` : ``}
          />

          <label>Password</label>
          <div className={styles.passwordWrapper}>
            <input
              type={showPass ? "text" : "password"}
              placeholder="Enter your password"
              name="password"
            />
            <span
              className={styles.eyeIcon}
              onClick={() => setShowPass((prev) => !prev)}
            >
              {showPass ? <FaRegEye /> : <FaRegEyeSlash />}
            </span>
          </div>

          {/* Forgot Password link */}
          <div className={styles.forgotPassword}>
            <Link to="/forgot-password">Forgot Password?</Link>
          </div>

          <button
            type="submit"
            className={styles.signinBtn}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Signing in..." : "Sign In"}
          </button>
        </Form>

        <p className={styles.footerText}>
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>

      {/* Right Side - Image Section */}
      <div className={styles.right}>
        <img
          src="/signUp.jpg"
          alt="Signin image"
          className={styles.rightImage}
        />

        <p className={styles.rightText}>
          Welcome back! Sign in to continue your English learning journey
        </p>

        {/* Founder Section */}
        <div className={styles.profile}>
          <div className={styles.owner}>
            <h4>Umar Farooq | Hamza Sheikh</h4>
            <p>Founder of Vocaby</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function action({ request }) {
  try {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);

    // call your signin API here
    const result = await signInUser(data);

    const { token, user } = result;

    console.log(token);
    console.log(user);

    return redirect(
      `/auth/callback?token=${encodeURIComponent(
        token
      )}&user=${encodeURIComponent(JSON.stringify(user))}`
    );
  } catch (error) {
    console.log(error);
    return { error: error.message };
  }
}
