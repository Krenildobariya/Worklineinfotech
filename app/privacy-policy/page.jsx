"use client";

import React from "react";
import styles from "./PrivacyPolicy.module.css";

const PrivacyPolicyPage = () => {
  return (
    <div className={styles.container}>
      <img src="/images/bg-2.png" alt="" />
      <header className={styles.header}>
        <h1>Privacy Policy</h1>
        <p className={styles.lastUpdated}>Last Updated: September 18, 2025</p>
      </header>
      <section className={styles.section}>
        <p>
          Workline Infotech ("we", "our", "us") is committed to protecting your
          privacy. This Privacy Policy explains how we collect, use, and
          disclose information about you when you use our website and services.
        </p>
      </section>
      <section className={styles.section}>
        <h2>Information We Collect</h2>
        <p>
          We may collect personal information that you voluntarily provide to us
          when you express an interest in obtaining information about us or our
          services, when you participate in activities on the website, or
          otherwise when you contact us. The personal information that we
          collect depends on the context of your interactions with us and the
          website, the choices you make and the services you use.
        </p>
      </section>
      <section className={styles.section}>
        <h2>How We Use Your Information</h2>
        <p>
          We use the information we collect or receive for various business
          purposes, including: to provide and manage our services, to respond to
          your inquiries, to send you marketing and promotional communications,
          and to improve our services and your user experience.
        </p>
      </section>
      <section className={styles.section}>
        <h2>Contact Us</h2>
        <p>
          If you have questions or comments about this policy, you may contact
          us at:{" "}
          <a href="mailto:worklineinfotech@gmail.com">
            worklineinfotech@gmail.com
          </a>
        </p>
      </section>
    </div>
  );
};

export default PrivacyPolicyPage;
