"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./ImageSlider.module.css";

const ImageSlider = () => {
  const sliderTrackRef = useRef(null);
  const currentIndexRef = useRef(0);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const sliderTrack = sliderTrackRef.current;
    if (!sliderTrack) return;

    const sliderItems = Array.from(
      sliderTrack.querySelectorAll(`.${styles.presentslideritem}`)
    );
    const totalItems = sliderItems.length;

    const waitForImages = () => {
      const images = sliderTrack.querySelectorAll("img");
      let loadedCount = 0;

      const onImageLoad = () => {
        loadedCount++;
        if (loadedCount === images.length) {
          initializeSlider();
        }
      };

      images.forEach((img) => {
        if (img.complete) {
          onImageLoad();
        } else {
          img.addEventListener("load", onImageLoad);
        }
      });
    };

    const initializeSlider = () => {
      const firstItem = sliderItems[0];
      if (!firstItem) return;

      if (sliderItems.length > 0) {
        const originalItems = [...sliderItems];
        originalItems.forEach((item) => {
          const clonedItem = item.cloneNode(true);
          sliderTrack.appendChild(clonedItem);
        });
        originalItems.forEach((item) => {
          const clonedItem = item.cloneNode(true);
          sliderTrack.appendChild(clonedItem);
        });
      }

      const itemWidth = firstItem.offsetWidth + 15;
      const containerWidth = 1260;
      const itemsPerView = 4;
      const totalSlides = totalItems;

      sliderTrack.style.transition = "none";
      sliderTrack.style.transform = `translateX(0px)`;

      const slide = () => {
        const loopPoint = totalItems * itemWidth;

        let currentPosition = currentIndexRef.current * itemWidth;

        if (currentPosition >= loopPoint) {
          sliderTrack.style.transition = "none";
          sliderTrack.style.transform = `translateX(0px)`;
          currentIndexRef.current = 0;

          void sliderTrack.offsetWidth;
          setTimeout(() => {
            sliderTrack.style.transition = "transform 0.6s ease-in-out";
          }, 50);
          return;
        }

        sliderTrack.style.transition = "transform 0.6s ease-in-out";
        const transformValue = -currentPosition;
        sliderTrack.style.transform = `translateX(${transformValue}px)`;

        currentIndexRef.current++;
      };

      const intervalId = setInterval(slide, 3000);

      setIsInitialized(true);

      return () => {
        clearInterval(intervalId);
        if (sliderTrack) {
          sliderTrack.style.transition = "none";
        }
      };
    };

    waitForImages();

    return () => {
      setIsInitialized(false);
    };
  }, []);

  return (
    <div className={styles.presentcontentslider}>
      <div className={styles.presentslidertrack} ref={sliderTrackRef}>
        <div className={styles.presentslideritem}>
          <img src="/images/f1.png" alt="Image 1" />
        </div>
        <div className={styles.presentslideritem}>
          <img src="/images/f2.png" alt="Image 2" />
        </div>
        <div className={styles.presentslideritem}>
          <img src="/images/f3.png" alt="Image 3" />
        </div>
        <div className={styles.presentslideritem}>
          <img src="/images/f4.png" alt="Image 4" />
        </div>
        <div className={styles.presentslideritem}>
          <img src="/images/f5.png" alt="Image 5" />
        </div>
        <div className={styles.presentslideritem}>
          <img src="/images/f3.png" alt="Image 5" />
        </div>
      </div>
    </div>
  );
};

export default ImageSlider;
