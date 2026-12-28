import React, { useRef } from "react";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

import styles from "./StudentCertificates.module.css";
import { getAllCertificates } from "../../services/certificateService";
import Loader from "../../components/Loader";

export default function StudentCertificates() {
  const { token } = useSelector((state) => state.auth || {});
  const templateRef = useRef();

  const { data, isLoading } = useQuery({
    queryKey: ["certificates"],
    queryFn: () => getAllCertificates(token),
    enabled: !!token,
    select: (res) => res?.certificates || [],
  });

  // Capitalize student name
  const capitalize = (name) =>
    name ? name.charAt(0).toUpperCase() + name.slice(1) : "";

  // Generate PDF
  const handleGeneratePDF = async (cert) => {
    try {
      toast.loading("Preparing your certificate...");

      const element = templateRef.current;

      // 🔥 Temporarily show certificate
      element.style.display = "block";

      await new Promise((res) => setTimeout(res, 200)); // Allow browser to render

      const canvas = await html2canvas(element, {
        scale: 3,
        useCORS: true,
        allowTaint: true,
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("landscape", "mm", "a4");

      const width = pdf.internal.pageSize.getWidth();
      const height = (canvas.height * width) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, width, height);
      pdf.save(`Vocaby-Certificate-${cert._id}.pdf`);

      toast.dismiss();
      toast.success("Certificate downloaded!");

      // 🔥 Hide certificate again
      element.style.display = "none";
    } catch (err) {
      toast.dismiss();
      toast.error("Failed to generate PDF");
      console.error(err);
    }
  };

  if (isLoading) return <Loader />;

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.heading}>Your Certificates</h1>
      {data.length === 0 && (
        <p className={styles.noCertMessage}>
          You do not have any certificates yet.
        </p>
      )}

      {/* Hidden Certificate Template */}
      <div ref={templateRef} className={styles.certificateTemplate}>
        <div className={styles.border}>
          <div className={styles.innerBorder}>
            <h1 className={styles.certTitle}>Certificate of Completion</h1>

            <p className={styles.certSubtitle}>This is awarded to</p>

            {/* Student Name */}
            <h2 id="certStudentName" className={styles.studentName}></h2>

            <p className={styles.description}>
              for successfully completing the English Learning Course
            </p>

            <p id="certLevel" className={styles.levelLine}></p>

            <p id="certId" className={styles.certId}></p>

            <p id="certDate" className={styles.dateLine}></p>

            {/* App Brand */}
            <p id="appBrand" className={styles.brandName}>
              Vocaby
            </p>

            <div className={styles.signatureRow}>
              <div>
                <p className={styles.sigName}>Umar</p>
                <p className={styles.sigLabel}>Head Instructor</p>
              </div>

              <div>
                <p className={styles.sigName}>Umar & Hamza</p>
                <p className={styles.sigLabel}>Admin</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Certificates List */}
      {data.map((cert) => (
        <div key={cert._id} className={styles.card}>
          <h3 className={styles.level}>Level: {cert.level}</h3>
          <p className={styles.date}>
            Issued on {new Date(cert.issuedAt).toLocaleDateString()}
          </p>

          <button
            className={styles.downloadBtn}
            onClick={() => {
              document.getElementById("certStudentName").textContent =
                capitalize(cert.student?.name);

              document.getElementById("certId").textContent =
                "Certificate No: " + cert.certificateNumber;

              document.getElementById("certLevel").textContent =
                "Level: " + cert.level;

              document.getElementById("certDate").textContent =
                "Issued on: " + new Date(cert.issuedAt).toLocaleDateString();

              handleGeneratePDF(cert);
            }}
          >
            Download Certificate
          </button>
        </div>
      ))}
    </div>
  );
}
