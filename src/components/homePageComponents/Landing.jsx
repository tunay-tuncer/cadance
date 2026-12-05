"use client";

// DEPENDENCIES
import { useEffect, useRef, useState, useContext } from "react";
import { ProjectContext } from "../../context/ProjectContext";
import styles from "../../styles/Landing.module.css";

const VIDEO_TEXTS = {
    English: ["ARCHITECTURE", "PRODUCT DESIGN", "3D VISUALIZATION", "RENOVATION"],
    Türkçe: ["MİMARLIK", "ÜRÜN TASARIMI", "3D GÖRSELLEŞTİRME", "TADİLAT"],
};

const Landing = () => {
    const videoRef = useRef(null);
    const { selectedLanguage } = useContext(ProjectContext);

    const currentLang = VIDEO_TEXTS[selectedLanguage] ? selectedLanguage : "English";

    const [currentTextIndex, setCurrentTextIndex] = useState(0);

    // SETUP FOR AUTOPLAY WHEN LOADED
    useEffect(() => {
        if (videoRef.current) {
            videoRef.current
                .play()
                .catch((error) => console.error("Autoplay prevented:", error));
        }
    }, []);

    // VIDEO TEXT ANIMATION
    useEffect(() => {
        const currentList = VIDEO_TEXTS[currentLang];

        const textInterval = setInterval(() => {
            setCurrentTextIndex((prevIndex) => (prevIndex + 1) % currentList.length);
        }, 4000);

        return () => clearInterval(textInterval);
    }, [currentLang]);

    return (
        <div id="video" className={styles.mainContainer}>
            <div className={styles.videoContainer}>
                <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster="https://res.cloudinary.com/dabmjz0xr/image/upload/q_auto/CadanceMetaImage_uwqmp8.png"
                >
                    <source src="/logoAnimation.webm" type="video/webm" />
                    Your browser does not support the video tag.
                </video>

                <div className={styles.videoTextDiv}>
                    <h1>CADANCE</h1>
                    <p>{VIDEO_TEXTS[currentLang][currentTextIndex]}</p>
                </div>
            </div>
        </div>
    );
};

export default Landing;
