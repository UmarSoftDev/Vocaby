import React, { useState } from "react";
import { Form, Link, redirect, useNavigation } from "react-router-dom";
import { FaFacebook, FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

import styles from "./SignUp.module.css";
import { createStudent } from "../services/apiSignUp";
import {
  handleFacebookSignIn,
  handleGoogleSignIn,
} from "../services/authServices";

export default function Signup() {
  const [showPass, setShowPass] = useState(false);
  const navigation = useNavigation();

  const isSubmitting = navigation.state === "submitting";

  return (
    <div className={styles.container}>
      {/* Left Side - Image Section */}
      <div className={styles.left}>
        <img
          src="/signUp.jpg"
          alt="Signup image"
          className={styles.leftImage}
        />

        <p className={styles.leftText}>
          Sign up now and take the first step toward confidence in English
          communication
        </p>

        <div className={styles.profile}>
          <div className={styles.owner}>
            <h4>Umar Farooq | Hamza Sheikh</h4>
            <p>Founder of Vocaby</p>
          </div>
        </div>
      </div>

      {/* Right Side - Signup Form */}
      <div className={styles.right}>
        <h2>Create Your Account</h2>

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
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            name="name"
            required
          />

          <label>Email address</label>
          <input
            type="email"
            placeholder="Enter your email"
            name="email"
            required
          />

          <label>Password</label>
          <div className={styles.passwordWrapper}>
            <input
              type={showPass ? "text" : "password"}
              placeholder="Enter your password"
              name="password"
              required
            />
            <span
              className={styles.eyeIcon}
              onClick={() => setShowPass((prev) => !prev)}
            >
              {showPass ? <FaRegEye /> : <FaRegEyeSlash />}
            </span>
          </div>

          {/* Dropdown Menu */}
          <label htmlFor="level">Select level</label>
          <select name="level" id="level" required className={styles.selectBox}>
            <option value="" disabled selected>
              Select your level
            </option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advance">Advanced</option>
          </select>

          <button
            type="submit"
            className={styles.signupBtn}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Sign Up"}
          </button>
        </Form>

        <p className={styles.footerText}>
          Already have an account? <Link to="/">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

export async function action({ request }) {
  try {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);

    const result = await createStudent(data);

    if (result.message === "User registered successfully") {
      alert(`Welcome ${result.user.name}, please login now!`);
      const userEmail = result.user.email;

      return redirect(`/?email=${encodeURIComponent(userEmail)}`);
    }
  } catch (error) {
    console.log(error);
    return { error: error.message };
  }
}
