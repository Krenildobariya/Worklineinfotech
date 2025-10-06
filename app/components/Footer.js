"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footersection}>
      <div className={styles.topfootersection}>
        <div className={styles.footerContent}>
          <div className={`${styles.footerColumn} ${styles.footerColumnfirst}`}>
            <Image
              src="/images/footer.png"
              alt="Workline Infotech Logo"
              width={250}
              height={50}
            />
            <p>
              © 2024, Workline Infotech. All rights reserved.
              <br />
              Registration number: 306200594
            </p>

            <a
              className={styles.email}
              href="mailto:worklineinfotech@gmail.com"
            >
              <img src="/images/en.png" alt="" />
              <p>worklineinfotech@gmail.com</p>
            </a>
            <div className={styles.address}>
              <p>
                <img src="/images/lo.png" alt="" />
                316, Radhika Optima, Motavarachha, <br /> Surat, Gujarat -
                394101
              </p>
            </div>
          </div>
        </div>

        <div className={styles.rightfooterColumn}>
          <div className={styles.footerColumn}>
            <h3>Company</h3>
            <ul>
              {/* Har list item ko Link component se wrap kiya gaya hai */}
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/Career">Career</Link>
              </li>
              <li>
                <Link href="/Contactus">Contact us</Link>
              </li>
              <li>
                <Link href="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms">Terms and Conditions</Link>
              </li>
            </ul>
          </div>

          <div className={styles.footerColumn}>
            <h3>IT Services</h3>
            <ul>
              {/* Har list item ko Link component se wrap kiya gaya hai */}
              <li>
                <Link href="/services/mobile-app">Mobile App Development</Link>
              </li>
              <li>
                <Link href="/services/web-development">Web Development</Link>
              </li>
              <li>
                <Link href="/services/ui-ux-design">UI/UX Design</Link>
              </li>
              <li>
                <Link href="/services/animation-design">Animation Design</Link>
              </li>
              <li>
                <Link href="/services/digital-marketing">
                  Digital marketing
                </Link>
              </li>
              <li>
                <Link href="/services/it-consulting">IT consulting</Link>
              </li>
              <li>
                <Link href="/services/testing-qa">Testing and QA</Link>
              </li>
            </ul>
          </div>

          <div className={styles.footerColumn}>
            <h3>Career</h3>
            <ul>
              {/* Har list item ko Link component se wrap kiya gaya hai */}
              <li>
                <Link href="/career">Current Openings</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className={styles.worklinesection}>
        <img src="/images/Workline.png" alt="" />
      </div>

      <div className={styles.footerBottom}>
        <p>Copyright ©2021-2025 Workline Infotech | All Rights Reserved</p>
        <div className={styles.socialIcons}>
          {/* Social media links me koi badlav nahi kiya gaya hai */}
          <a href="#">
            <Image
              src="/images/social/behance.webp"
              alt="Behance"
              width={24}
              height={24}
            />
          </a>
          <a href="#">
            <Image
              src="/images/social/dribble.webp"
              alt="Dribble"
              width={24}
              height={24}
            />
          </a>
          <a href="#">
            <Image
              src="/images/social/github.webp"
              alt="GitHub"
              width={24}
              height={24}
            />
          </a>
          <a href="#">
            <Image
              src="/images/social/instagram.webp"
              alt="Instagram"
              width={24}
              height={24}
            />
          </a>
          <a href="#">
            <Image
              src="/images/social/linkedin.webp"
              alt="LinkedIn"
              width={24}
              height={24}
            />
          </a>
          <a href="#">
            <Image
              src="/images/social/pinterest.webp"
              alt="Pinterest"
              width={24}
              height={24}
            />
          </a>
          <a href="#">
            <Image
              src="/images/social/shutterstock.webp"
              alt="Shutterstock"
              width={24}
              height={24}
            />
          </a>
          <a href="#">
            <Image
              src="/images/social/skype.webp"
              alt="Skype"
              width={24}
              height={24}
            />
          </a>
          <a href="#">
            <Image
              src="/images/social/telegram.webp"
              alt="Telegram"
              width={24}
              height={24}
            />
          </a>
          <a href="#">
            <Image
              src="/images/social/twitter.webp"
              alt="Twitter"
              width={24}
              height={24}
            />
          </a>
          <a href="#">
            <Image
              src="/images/social/whatsapp.webp"
              alt="WhatsApp"
              width={24}
              height={24}
            />
          </a>
          <a href="#">
            <Image
              src="/images/social/youtube.webp"
              alt="YouTube"
              width={24}
              height={24}
            />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
