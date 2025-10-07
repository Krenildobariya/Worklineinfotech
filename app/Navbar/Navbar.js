"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const servicesRef = useRef(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleServices = (event) => {
    event.stopPropagation(); // Prevents the main menu from closing
    setIsServicesOpen(!isServicesOpen);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      // Close the main menu if the click is outside
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsMenuOpen(false);
        setIsServicesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  return (
    <nav className={styles.navbar}>
      <div className={styles.navbarInner}>
        <div className={styles.logoContainer}>
          <Link href="/">
            <Image
              src="/images/logo.png"
              alt="Workline Logo"
              width={150}
              height={50}
              priority
            />
          </Link>
        </div>

        <button
          className={styles.hamburger}
          onClick={toggleMenu}
          ref={buttonRef}
        >
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
        </button>

        <ul
          className={`${styles.navList} ${
            isMenuOpen ? styles.navListOpen : ""
          }`}
          ref={menuRef}
        >
          <li>
            <Link href="/work" className={styles.navLink}>
              <p>Work</p>
            </Link>
          </li>
          <li className={styles.servicesDropdown} ref={servicesRef}>
            <p className={styles.navLink} onClick={toggleServices}>
              Services
            </p>
            <ul
              className={`${styles.dropdownMenu} ${
                isServicesOpen ? styles.dropdownMenuOpen : ""
              }`}
            >
              <li>
                <Link
                  href="/services/mobile-app"
                  className={styles.dropdownLink}
                >
                  <p>Mobile App Development</p>
                </Link>
              </li>
              <li>
                <Link
                  href="/services/web-development"
                  className={styles.dropdownLink}
                >
                  <p>Web Development</p>
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ui-ux-design"
                  className={styles.dropdownLink}
                >
                  <p>UI/UX Design</p>
                </Link>
              </li>
              <li>
                <Link
                  href="/services/animation-design"
                  className={styles.dropdownLink}
                >
                  <p>Animation Design</p>
                </Link>
              </li>
              <li>
                <Link
                  href="/services/digital-marketing"
                  className={styles.dropdownLink}
                >
                  <p>Digital marketing</p>
                </Link>
              </li>
              <li>
                <Link
                  href="/services/it-consulting"
                  className={styles.dropdownLink}
                >
                  <p>IT consulting</p>
                </Link>
              </li>
              <li>
                <Link
                  href="/services/testing-qa"
                  className={styles.dropdownLink}
                >
                  <p>Testing and QA</p>
                </Link>
              </li>
            </ul>
          </li>
          <li>
            <Link href="/resources" className={styles.navLink}>
              <p>Resources</p>
            </Link>
          </li>
          <li>
            <Link href="/blog" className={styles.navLink}>
              <p>Blog</p>
            </Link>
          </li>
          <li>
            <Link href="/Contactus" className={styles.navLink}>
              <p>Contact us</p>
            </Link>
          </li>
          <li>
            <button className={styles.menuletsTalkButton}>
              Let&apos;s Talk
            </button>
          </li>
        </ul>
        <button className={styles.letsTalkButton}>Let&apos;s Talk</button>
      </div>
    </nav>
  );
}
