"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Career.module.css";

const CareerPage = () => {
  const currentOpenings = [
    { title: "Senior Web Developer", href: "/career/web-developer" },
    { title: "UI/UX Designer", href: "/career/ui-ux-designer" },
    {
      title: "Mobile App Developer (iOS/Android)",
      href: "/career/mobile-developer",
    },
    {
      title: "Digital Marketing Specialist",
      href: "/career/digital-marketing",
    },
  ];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Join Our Team</h1>
        <p className={styles.tagline}>
          Shape the future with us. Grow your career at Workline Infotech.
        </p>
      </header>

      <section className={styles.introSection}>
        <div className={styles.textBlock}>
          <p>
            At Workline Infotech, we believe our greatest strength is our
            people. We want to create a place where
            <br /> creativity and innovation can flourish. We maintain a
            supportive and collaborative environment, where <br /> you get the
            opportunity to advance your skills and face new challenges.
          </p>
          <div className={styles.benefits}>
            <h3>Why Work With Us?</h3>
            <ul>
              <li>Competitive salary and benefits</li>
              <li>Flexible work hours</li>
              <li>Continuous learning and development opportunities</li>
              <li>A culture of respect and collaboration</li>
            </ul>
          </div>
        </div>
        {/* <div className={styles.imageBlock}>
          <Image
            src="public/images/img.png" // Placeholder image
            alt="Workline Infotech Team"
            width={600}
            height={400}
            priority
          />
        </div> */}
      </section>

      <section className={styles.openingsSection}>
        <h2>Current Openings</h2>
        <ul className={styles.openingsList}>
          {currentOpenings.map((opening) => (
            <li key={opening.title}>
              <Link href={opening.href} className={styles.openingLink}>
                {opening.title}
              </Link>
            </li>
          ))}
          <li className={styles.noOpenings}>
            <p>
              Don't see a suitable role?{" "}
              <a href="mailto:worklineinfotech@gmail.com">
                Send us your resume
              </a>
            </p>
          </li>
        </ul>
      </section>
    </div>
  );
};

export default CareerPage;
