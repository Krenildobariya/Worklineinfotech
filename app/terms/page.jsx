"use client";

import React from "react";
import styles from "./Terms.module.css";

const TermsPage = () => {
  return (
    <div className={styles.container}>
      <img src="/images/bg.png" alt="" />
      <header className={styles.header}>
        <h1>Terms and Conditions</h1>
        <p className={styles.lastUpdated}>Last Updated: September 18, 2025</p>
      </header>
      <section className={styles.section}>
        <p>
          Welcome to Workline Infotech! These terms and conditions outline the
          rules and regulations for the use of Workline Infotech's Website,
          located at yourwebsite.com.
        </p>
      </section>
      <section className={styles.section}>
        <h2>Agreement to Terms</h2>
        <p>
          By accessing this website, we assume you accept these terms and
          conditions. Do not continue to use Workline Infotech if you do not
          agree to take all of the terms and conditions stated on this page.
        </p>
      </section>
      <section className={styles.section}>
        <h2>Intellectual Property Rights</h2>
        <p>
          Other than the content you own, under these terms, Workline Infotech
          and/or its licensors own all the intellectual property rights and
          materials contained in this website.
        </p>
      </section>
      <section className={styles.section}>
        <h2>User Content</h2>
        <p>
          In these Website Standard Terms and Conditions, "User Content" shall
          mean any audio, video, text, images or other material you choose to
          display on this Website. By displaying Your Content, you grant
          Workline Infotech a non-exclusive, worldwide irrevocable,
          sub-licensable license to use, reproduce, adapt, publish, translate
          and distribute it in any and all media.
        </p>
      </section>
    </div>
  );
};

export default TermsPage;
