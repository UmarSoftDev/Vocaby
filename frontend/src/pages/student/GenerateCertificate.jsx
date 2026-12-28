// File: src/components/GenerateCertificate/GenerateCertificate.jsx
import React from "react";
import { useSelector } from "react-redux";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import styles from "./GenerateCertificate.module.css";
import { generateCertificate } from "../../services/certificateService";

export default function GenerateCertificate() {
  const { token, user } = useSelector((state) => state.auth || {});

  // ✅ React Query v5 correct syntax
  const mutation = useMutation({
    mutationFn: () => generateCertificate(token),

    onSuccess: (data) => {
      toast.success("Certificate generated successfully!");

      if (data?.certificateUrl) {
        window.open(data.certificateUrl, "_blank");
      }
    },

    onError: (error) => {
      toast.error(error.message || "Failed to generate certificate");
    },
  });

  const handleGenerate = () => {
    if (!token) {
      toast.error("You must be logged in to generate certificate.");
      return;
    }

    if (user?.role !== "student") {
      toast.error("Only students can generate certificates.");
      return;
    }

    mutation.mutate();
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h2 className={styles.title}>Generate Certificate</h2>
        <p className={styles.subtitle}>
          Click the button below to generate your certificate.
        </p>

        <button
          className={styles.button}
          onClick={handleGenerate}
          disabled={mutation.isLoading}
        >
          {mutation.isLoading ? "Generating..." : "Generate Certificate"}
        </button>
      </div>
    </div>
  );
}
