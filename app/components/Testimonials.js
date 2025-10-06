"use client";

import React, { useState, useEffect } from "react";
import TestimonialCard from "./TestimonialCard";
import styles from "./Testimonials.module.css";

const testimonialsData = [
  {
    id: 1,
    text: '"Working with Workline Infotech was an outstanding experience. Their attention to detail and innovative approach helped us achieve our project goals efficiently and within the timeline. The team was always responsive and offered creative solutions to enhance our product."',
    author: "Greg Thompson",
    title: "Director of Operations at Tech Innovators",
    imageUrl: "/images/slider/user/img-1.jpg",
  },
  {
    id: 2,
    text: '"The team at Workline Infotech exceeded our expectations with their professional service. Their ability to understand our business requirements and transform them into functional and aesthetically pleasing designs has made a huge difference for our brand."',
    author: "Greg Thompson",
    title: "Director of Operations at Tech Innovators",
    imageUrl: "/images/slider/user/img-2.jpg",
  },
  {
    id: 3,
    text: '"We had the pleasure of working with Workline Infotech on our mobile app development. Their team\'s technical expertise, along with their strong understanding of design, made the entire process seamless. We look forward to future collaborations."',
    author: "Greg Thompson",
    title: "Director of Operations at Tech Innovators",
    imageUrl: "/images/slider/user/img-3.jpg",
  },
  {
    id: 4,
    text: '"We had the pleasure of working with Workline Infotech on our mobile app development. Their team\'s technical expertise, along with their strong understanding of design, made the entire process seamless. We look forward to future collaborations."',
    author: "Greg Thompson",
    title: "Director of Operations at Tech Innovators",
    imageUrl: "/images/slider/user/img-4.jpg",
  },
];

const clonedTestimonialsData = [...testimonialsData, ...testimonialsData];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const delay = 3000;
  const transitionDuration = 1000;

  useEffect(() => {
    const totalItems = testimonialsData.length;
    const timer = setTimeout(() => {
      if (currentIndex >= totalItems) {
        document.querySelector(`.${styles.carouselInner}`).style.transition =
          "none";
        setCurrentIndex(1);

        setTimeout(() => {
          document.querySelector(
            `.${styles.carouselInner}`
          ).style.transition = `transform ${
            transitionDuration / 1000
          }s ease-in-out`;
        }, 50);
      } else {
        setCurrentIndex((prevIndex) => prevIndex + 1);
      }
    }, delay + transitionDuration);

    return () => clearTimeout(timer);
  }, [currentIndex, delay, transitionDuration]);

  return (
    <section className={styles.testimonialsSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <img
            src="/images/he.png"
            alt="Star Icon"
            className={styles.starIcon}
          />
          <h1 className={styles.mainHeading}>What Our Client Say</h1>
          <p className={styles.subHeading}>
            We are dedicated to delivering top-tier services and fostering
            enduring partnerships with our clients, <br /> empowering them to
            succeed and innovate in the digital world
          </p>
        </div>

        <div className={styles.carouselWrapper}>
          <div
            className={styles.carouselInner}
            style={{
              transform: `translateX(-${currentIndex * (100 / 3)}%)`,
              transition: `transform ${transitionDuration / 1000}s ease-in-out`,
            }}
          >
            {clonedTestimonialsData.map((testimonial, index) => (
              <TestimonialCard
                key={`${testimonial.id}-${index}`}
                testimonial={testimonial}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
