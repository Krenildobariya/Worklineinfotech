"use client";

import React from "react";
import Image from "next/image";
import styles from "./About.module.css";

const AboutPage = () => {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>
          About <br /> Workline Infotech
        </h1>
        <p className={styles.tagline}>
          Turning Ideas into Reality through Technology
        </p>
      </header>
      <section className={styles.introSection}>
        <div className={styles.textBlock}>
          <p>
            Welcome to Workline Infotech, where innovation meets excellence.
            Founded in 2024, our mission is to provide cutting-edge IT services
            that empower businesses to thrive in the digital world. We are a
            team of passionate and skilled professionals dedicated to delivering
            top-notch solutions in web development, mobile apps, and more.
          </p>
        </div>
        <div className={styles.imageBlock}>
          <Image
            src="/images/cta.png"
            alt="Workline Infotech Team"
            width={500}
            height={400}
            priority
          />
        </div>
      </section>
      <section className={styles.missionSection}>
        <h2>Our Mission</h2>
        <p>
          Our goal is to be a reliable technology partner for our clients,
          offering customized solutions that drive growth and efficiency. We
          believe in building long-term relationships based on trust,
          transparency, and a commitment to quality.
        </p>
      </section>
      <section className={styles.valuesSection}>
        <h2>Our Values</h2>
        <div className={styles.valuesGrid}>
          <div className={styles.valueItem}>
            <h3>Innovation</h3>
            <p>
              We constantly explore new technologies and creative approaches to
              deliver unique and effective solutions.
            </p>
          </div>
          <div className={styles.valueItem}>
            <h3>Integrity</h3>
            <p>
              We operate with honesty and transparency, ensuring our clients are
              always well-informed and confident in our partnership.
            </p>
          </div>
          <div className={styles.valueItem}>
            <h3>Excellence</h3>
            <p>
              We are committed to delivering the highest quality in every
              project, paying close attention to detail and user experience.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
