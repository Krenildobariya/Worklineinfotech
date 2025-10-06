"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import styles from "./PartnerSection.module.css";

const PartnerSection = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.5,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.partnerSection}>
      <div className={styles.contentWrapper}>
        <div className={styles.leftContent}>
          <h1 className={styles.heading}>
            The partner for <br /> your startup journey
          </h1>
          <p className={styles.description}>
            Organize all tasks, notes, files, and conversations into a calendar
            for streamlined planning and efficient tracking.
          </p>
          <button className={styles.readMoreButton}>Read more</button>
        </div>
        <div className={styles.rightImage}>
          <div
            className={`${styles.imageContainer} ${
              isVisible ? styles.animate : ""
            }`}
          >
            <Image
              src="/images/mobl.png"
              alt="iPhone Mockup"
              layout="fill"
              objectFit="contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnerSection;
