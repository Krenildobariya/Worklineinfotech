import React from "react";
import styles from "./TestimonialCard.module.css";

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className={styles.card}>
      <p className={styles.text}>{testimonial.text}</p>
      <div className={styles.authorInfo}>
        <img
          src={testimonial.imageUrl}
          alt={testimonial.author}
          className={styles.authorImage}
        />
        <div className={styles.authorDetails}>
          <p className={styles.authorName}>{testimonial.author}</p>
          <p className={styles.authorTitle}>{testimonial.title}</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;