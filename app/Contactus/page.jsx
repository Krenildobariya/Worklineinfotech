"use client";

import React from "react";
import styles from "./Contactus.module.css";
import Image from "next/image";

export default function ContactUsPage() {
  return (
    <div className={styles.contactContainer}>
      <img src="/images/bg-dark.png" alt="" />
      <div className={styles.contentWrapper}>
        <div className={styles.textSection}>
          <h1>Get in Touch</h1>
          <p>
            We're here to help you turn your ideas into reality. Whether you
            have a question, want to start a project, or just want to say hi,
            feel free to reach out. We'd love to hear from you.
          </p>
          <div className={styles.infoBlock}>
            <h2>Contact Details</h2>
            <p>
              Email:
              <a href="mailto:worklineinfotech@gmail.com">
                worklineinfotech@gmail.com
              </a>
            </p>
            <p>Phone: +1 (123) 456-7890</p>
            <p>
              Address: 316, Radhika Optima, Motavarachha, Surat, Gujarat -
              394101
            </p>
          </div>
        </div>
        <div className={styles.formSection}>
          <h2>Send us a message</h2>
          <form className={styles.contactForm}>
            <div className={styles.formGroup}>
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                required
              ></textarea>
            </div>
            <button type="submit" className={styles.submitButton}>
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
