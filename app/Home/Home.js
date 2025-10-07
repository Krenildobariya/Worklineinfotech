import Image from "next/image";
import styles from "./Home.module.css";
import ImageSlider from "../components/ImageSlider";
import PartnerSection from "../components/PartnerSection";
import Testimonials from "../components/Testimonials";

export default function Home() {
  return (
    <div className={styles.homeContainer}>
      <div className={styles.heroSection}>
        <img className={styles.herobackground} src="/images/bgli.png" alt="" />

        {/* Small Banner */}
        <div className={styles.smallBanner}>
          <p>We have Expert Team for</p>
          <div className={styles.expertImages}>
            <img src="/images/bgl.png" alt="Team Member 1" />
          </div>
        </div>

        {/* Main Heading */}
        <h1 className={styles.mainHeading}>
          The part for <br /> your startup journey
        </h1>

        {/* Description Text */}
        <p className={styles.descriptionText}>
          We specialize in creating innovative web interfaces, next-gen apps,
          and memorable brands <br />
          that engage audiences, elevate user experiences, and foster business
          growth.
        </p>

        {/* Let&apos;s Talk Button */}
        <button className={styles.heroButton}>Let&apos;s Talk</button>

        {/* Floating Icons/Logos */}
        <div className={styles.floatingIcons}>
          <Image
            src="/images/b1.png"
            alt="Flutter"
            width={130}
            height={130}
            className={styles.iconFlutter}
          />
          <Image
            src="/images/b2.png"
            alt="Figma"
            width={130}
            height={130}
            className={styles.iconFigma}
          />
          <Image
            src="/images/b3.png"
            alt="After Effects"
            width={130}
            height={130}
            className={styles.iconAe}
          />
          <Image
            src="/images/b4.png"
            alt="JavaScript"
            width={130}
            height={130}
            className={styles.iconJs}
          />
        </div>
      </div>

      <div className={styles.imgsection}>
        <div className={styles.imgcontant}>
          <img src="/images/demo.png" alt="img" />
        </div>
      </div>

      <section className={styles.logoSliderSection}>
        <div className={styles.sliderWrapper}>
          {/* Duplicate logos for infinite loop effect */}
          <div className={styles.logoTrack}>
            <div className={styles.logoItem}>
              <img src="/images/c1.webp" alt="ManualsNet Logo" />
            </div>
            <div className={styles.logoItem}>
              <img src="/images/c2.webp" alt="Moladin Logo" />
            </div>
            <div className={styles.logoItem}>
              <img src="/images/c3.webp" alt="Ciena Logo" />
            </div>
            <div className={styles.logoItem}>
              <img src="/images/c4.webp" alt="Bankly Logo" />
            </div>
            <div className={styles.logoItem}>
              <img src="/images/c5.webp" alt="Brizy Logo" />
            </div>
            <div className={styles.logoItem}>
              <img src="/images/c6.webp" alt="RockyThemes Logo" />
            </div>
            <div className={styles.logoItem}>
              <img src="/images/c7.webp" alt="ManualsNet Logo" />
            </div>
            <div className={styles.logoItem}>
              <img src="/images/c8.webp" alt="Moladin Logo" />
            </div>
            <div className={styles.logoItem}>
              <img src="/images/c9.webp" alt="Ciena Logo" />
            </div>
            <div className={styles.logoItem}>
              <img src="/images/c10.webp" alt="Bankly Logo" />
            </div>
            <div className={styles.logoItem}>
              <img src="/images/c11.webp" alt="Brizy Logo" />
            </div>
            <div className={styles.logoItem}>
              <img src="/images/c12.png" alt="RockyThemes Logo" />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.presentsection}>
        <div className={styles.presentcontent}>
          <img className={styles.presentef1} src="/images/b1.png" alt="" />
          <img className={styles.presentef2} src="/images/b3.png" alt="" />
          <h1>
            We Present <br />
            Our Premier Projects
          </h1>
          <p>
            We collaborate with clients to craft tailored design solutions,
            delivering <br /> comprehensive project results and unmatched value.
          </p>
          <button>Get Started</button>
        </div>

        <ImageSlider />

        <section className={styles.premiumSection}>
          <div className={styles.premiumContent}>
            <h1 className={styles.heading}>
              Premium services <br /> tailored to your needs
            </h1>
            <p className={styles.description}>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry&apos;s standard <br />{" "}
              dummy text ever since the 1500s, when an unknown printer took a
              galley of type and scrambled it to make a type specimen <br />{" "}
              book.
            </p>

            <div className={styles.boxesContainer}>
              <div className={styles.row}>
                <div className={styles.box}>
                  <div className={styles.imageWrapper}>
                    {/* <Image
                      src="/images/box1-icon.png"
                      alt="Service Icon 1"
                      layout="responsive"
                      width={100}
                      height={100}
                      objectFit="contain"
                    /> */}
                  </div>
                  <p className={styles.boxText}>
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the
                  </p>
                </div>

                <div className={styles.box}>
                  <div className={styles.imageWrapper}>
                    {/* <Image
                      src="public/images/MacBook.png"
                      alt="Service Icon 2"
                      layout="responsive"
                      width={100}
                      height={100}
                      objectFit="contain"
                    /> */}
                  </div>
                  <p className={styles.boxText}>
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the
                  </p>
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.singleBox}>
                  <div className={styles.singleBoximageWrapper}>
                    {/* <Image
                      src="/images/box3-icon.png"
                      alt="Service Icon 3"
                      layout="responsive",
                      width={100}
                      height={100}
                      objectFit="contain"
                    /> */}
                  </div>
                  <div className={styles.singleboxcontent}>
                    <h1>
                      There is a <br /> Process we <br /> can do.
                    </h1>
                    <p>
                      Lorem Ipsum is simply dummy text <br /> of the printing
                      and typesetting <br /> industry. Lorem Ipsum has been the
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <PartnerSection />

        <section className={styles.awssection}>
          <div className={styles.awssectioncontent}>
            <div className={styles.awssectionimg}>
              <img src="/images/logoic.png" alt="" />
            </div>
            <div className={styles.awssectiontext}>
              <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry&apos;s standard
                dummy <br />
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.skilledection}>
          <div className={styles.skilledsliderWrapper}>
            {/* Duplicate logos for infinite loop effect */}
            <div className={styles.profileTrack}>
              <div className={styles.profilrItem}>
                <img src="/images/g1.png" alt="ManualsNet Logo" />
              </div>
              <div className={styles.profilrItem}>
                <img src="/images/g2.png" alt="Moladin Logo" />
              </div>
              <div className={styles.profilrItem}>
                <img src="/images/g3.png" alt="Ciena Logo" />
              </div>
              <div className={styles.profilrItem}>
                <img src="/images/g4.png" alt="Bankly Logo" />
              </div>
              <div className={styles.profilrItem}>
                <img src="/images/g5.png" alt="Brizy Logo" />
              </div>
              <div className={styles.profilrItem}>
                <img src="/images/g6.png" alt="RockyThemes Logo" />
              </div>
              <div className={styles.profilrItem}>
                <img src="/images/g1.png" alt="ManualsNet Logo" />
              </div>
              <div className={styles.profilrItem}>
                <img src="/images/g2.png" alt="Moladin Logo" />
              </div>
              <div className={styles.profilrItem}>
                <img src="/images/g3.png" alt="Ciena Logo" />
              </div>
              <div className={styles.profilrItem}>
                <img src="/images/g4.png" alt="Bankly Logo" />
              </div>
              <div className={styles.profilrItem}>
                <img src="/images/g5.png" alt="Brizy Logo" />
              </div>
              <div className={styles.profilrItem}>
                <img src="/images/g6.png" alt="RockyThemes Logo" />
              </div>
            </div>
            <img
              className={styles.profilrunderline}
              src="/images/g8.png"
              alt=""
            />
          </div>
        </section>

        <Testimonials />

        <section className={styles.keyboardsection}>
          <img src="/images/Keyboard.png" alt="" />
        </section>

        <section className={styles.makesection}>
          <div className={styles.makecontent}>
            <h1>Let’s make your vision a reality!</h1>
            <p>
              We specialize in creating innovative web interfaces, next-gen
              apps, and memorable <br /> brands that engage audiences, elevate
              user experiences, and foster business growth.
            </p>
            <button>Let&apos;s Talk</button>
            <img src="/images/g8.png" alt="" />
          </div>
        </section>
      </section>
    </div>
  );
}
