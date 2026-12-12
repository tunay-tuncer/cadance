"use client";

// DEPENDENCIES
import { ProjectContext } from "../../context/ProjectContext";
import { useContext } from "react";
import Link from "next/link";
import styles from "../../styles/About.module.css";
import image from "../../assets/BlueGlassLogoPNG.png";

const imageSrc = typeof image === "string" ? image : image.src;

const About = () => {
    const { selectedLanguage } = useContext(ProjectContext);

    const content = {
        English: {
            subHeading: "Welcome to",
            heading: "CADANCE STUDIO",
            description: (
                <>
                    <strong>Cadance</strong> is a multidisciplinary studio uniting architectural design, execution, and furniture design. From initial concept to final handover, we craft clean, functional, and timeless solutions in every detail.
                    <br /><br />
                    Across turnkey renovations, custom furniture, architectural consultancy, and 3D visualization, we shape your spaces from start to finish with a cohesive design language.
                </>
            ),
            buttonText: "EXPLORE OUR PORTFOLIO",
        },
        Türkçe: {
            subHeading: "Hoşgeldiniz",
            heading: "CADANCE STÜDYO",
            description: (
                <>
                    <strong>Cadance</strong>, mimari tasarım, uygulama ve mobilya tasarımını bir araya getiren çok disiplinli bir stüdyodur. Fikir aşamasından anahtar teslim sürece kadar her detayda yalın, işlevsel ve zamansız çözümler üretiyoruz.
                    <br /><br />
                    Anahtar teslim tadilat, özel tasarım mobilya, mimari danışmanlık ve 3D görselleştirme alanlarında; mekanlarınızı baştan sona tutarlı bir tasarım diliyle şekillendiriyoruz.
                </>
            ),
            buttonText: "PORTFOLYOMUZU KEŞFEDİN",
        },
    };

    const currentLang = content[selectedLanguage] ? selectedLanguage : "English";

    return (
        <section id="about" className={styles.aboutMainContainer}>
            <img
                className={styles.aboutImage}
                src={imageSrc}
                alt="Cadance Studio mimari görselleştirme ve parametrik tasarım"
            />

            <div className={styles.textDiv}>
                <div className={styles.headingContainer}>
                    <span className={styles.subHeading}>{content[currentLang].subHeading}</span>
                    <h2 className={styles.heading}>{content[currentLang].heading}</h2>
                </div>

                <p>{content[currentLang].description}</p>
                <Link href="/portfolio" className={styles.portfolioLinkButton}>
                    {content[currentLang].buttonText}
                </Link>
            </div>
        </section>
    );
};

export default About;
