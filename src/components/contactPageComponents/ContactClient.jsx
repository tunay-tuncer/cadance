"use client";

import { useContext, useState } from "react";
import { ProjectContext } from "../../context/ProjectContext";
import Navbar from "../Navbar";
import styles from "../../styles/ContactUs.module.css";
import image from "../../assets/WindowsLogoFullBlack.22.jpg";

import { IoIosMail } from "react-icons/io";
import {
    FaPhone,
    FaArrowRight,
    FaInstagram,
    FaPinterest,
    FaWhatsapp,
    FaRegCopy,
    FaCheck,
} from "react-icons/fa6";

const imageSrc = typeof image === "string" ? image : image.src;

const ContactClient = () => {
    const { selectedLanguage } = useContext(ProjectContext);
    const [copiedTarget, setCopiedTarget] = useState(null);

    const corporatePhone = "+90 533 092 77 35";
    const corporatePhoneRaw = "+905330927735";

    const mailSubjects = {
        English: {
            viz: "mailto:info@cadancestudio.com?subject=[Cadance Studio] New Project Inquiry - Visualization",
            renovation:
                "mailto:info@cadancestudio.com?subject=[Cadance Studio] New Project Inquiry - Renovation",
            drawing:
                "mailto:info@cadancestudio.com?subject=[Cadance Studio] New Project Inquiry - Drawing/Project",
        },
        Türkçe: {
            viz: "mailto:info@cadancestudio.com?subject=[Cadance Studio] Yeni Proje Talebi - Görselleştirme",
            renovation:
                "mailto:info@cadancestudio.com?subject=[Cadance Studio] Yeni Proje Talebi - Tadilat / Yenileme",
            drawing:
                "mailto:info@cadancestudio.com?subject=[Cadance Studio] Yeni Proje Talebi - Proje / Çizim",
        },
    };

    const currentLang = mailSubjects[selectedLanguage] ? selectedLanguage : "Türkçe";

    const whatsappMessage =
        currentLang === "English"
            ? encodeURIComponent(
                  "Hello Cadance Studio, I would like to inquire about a new project."
              )
            : encodeURIComponent(
                  "Merhaba Cadance Studio, yeni bir proje hakkında bilgi ve teklif almak istiyorum."
              );

    const whatsappUrl = `https://wa.me/905330927735?text=${whatsappMessage}`;

    const handleCopy = (text, type, e) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        navigator.clipboard.writeText(text);
        setCopiedTarget(type);
        setTimeout(() => {
            setCopiedTarget(null);
        }, 2000);
    };

    return (
        <div
            id="contactUs"
            className={styles.contactUsMainContainer}
            style={{
                backgroundColor: "#ffffff",
                height: "calc(100vh - 4rem)",
                maxHeight: "calc(100vh - 4rem)",
                overflow: "hidden",
            }}
        >
            <Navbar />

            <div
                className={styles.contactUsContainer}
                style={{
                    backgroundColor: "#ffffff",
                    height: "100%",
                    maxHeight: "100%",
                    overflow: "hidden",
                }}
            >
                <div className={styles.imageWrapper}>
                    <img
                        src={imageSrc}
                        alt="Cadance Studio Design"
                        className={styles.contactUsImage}
                    />
                </div>

                <div className={styles.contactUsTextDiv}>
                    <div className={styles.headerSection}>
                        <div className={styles.headerBadge}>
                            <span className={styles.pulseDot}></span>
                            <span>
                                {currentLang === "English"
                                    ? "Available for New Projects"
                                    : "Yeni Projeler İçin Müsait"}
                            </span>
                        </div>
                        <h1>
                            {currentLang === "English" ? "START A PROJECT" : "PROJE BAŞLATIN"}
                        </h1>
                        <p className={styles.subtext}>
                            {currentLang === "English"
                                ? "Select your project category or contact our team directly through our corporate channels."
                                : "Doğrudan talep iletmek için proje türünüzü seçin veya kurumsal kanallarımızdan bize ulaşın."}
                        </p>
                    </div>

                    <div className={styles.projectTypeContainer}>
                        <a
                            href={mailSubjects[currentLang].viz}
                            className={styles.projectTypeCard}
                        >
                            <span>
                                {currentLang === "Türkçe" ? "Görselleştirme" : "Visualization"}
                            </span>
                            <FaArrowRight className={styles.arrowIcon} />
                        </a>
                        <a
                            href={mailSubjects[currentLang].renovation}
                            className={styles.projectTypeCard}
                        >
                            <span>{currentLang === "Türkçe" ? "Tadilat" : "Renovation"}</span>
                            <FaArrowRight className={styles.arrowIcon} />
                        </a>
                        <a
                            href={mailSubjects[currentLang].drawing}
                            className={styles.projectTypeCard}
                        >
                            <span>{currentLang === "Türkçe" ? "Çizim" : "Drawing"}</span>
                            <FaArrowRight className={styles.arrowIcon} />
                        </a>
                    </div>

                    <div className={styles.infoWrapper}>
                        <div className={styles.contactItem}>
                            <a href="mailto:info@cadancestudio.com" className={styles.contactText}>
                                <IoIosMail className={styles.infoIcon} />
                                <span className={styles.emailText}>info@cadancestudio.com</span>
                            </a>
                            <button
                                type="button"
                                className={styles.copyBtn}
                                onClick={(e) => handleCopy("info@cadancestudio.com", "email", e)}
                                aria-label={
                                    currentLang === "English" ? "Copy email" : "E-postayı kopyala"
                                }
                                title={
                                    currentLang === "English" ? "Copy email" : "E-postayı kopyala"
                                }
                            >
                                {copiedTarget === "email" ? (
                                    <span className={styles.copyFeedback}>
                                        <FaCheck className={styles.checkIcon} />
                                        {currentLang === "English" ? "Copied" : "Kopyalandı"}
                                    </span>
                                ) : (
                                    <FaRegCopy />
                                )}
                            </button>
                        </div>

                        <div className={styles.corporatePhoneCard}>
                            <div className={styles.corporatePhoneHeader}>
                                <span className={styles.corporateBadge}>
                                    {currentLang === "English" ? "CORPORATE LINE" : "ŞİRKET HATTI"}
                                </span>
                                <span className={styles.locationBadge}>
                                    {currentLang === "English" ? "Izmir / TR" : "İzmir / TR"}
                                </span>
                            </div>

                            <div className={styles.phoneMainRow}>
                                <a
                                    href={`tel:${corporatePhoneRaw}`}
                                    className={styles.phoneNumberLink}
                                >
                                    <FaPhone className={styles.phoneIcon} />
                                    <span className={styles.phoneDigits}>{corporatePhone}</span>
                                </a>
                                <button
                                    type="button"
                                    className={styles.copyBtn}
                                    onClick={(e) => handleCopy(corporatePhone, "phone", e)}
                                    aria-label={
                                        currentLang === "English"
                                            ? "Copy phone number"
                                            : "Numarayı kopyala"
                                    }
                                    title={
                                        currentLang === "English"
                                            ? "Copy phone number"
                                            : "Numarayı kopyala"
                                    }
                                >
                                    {copiedTarget === "phone" ? (
                                        <span className={styles.copyFeedback}>
                                            <FaCheck className={styles.checkIcon} />
                                            {currentLang === "English" ? "Copied" : "Kopyalandı"}
                                        </span>
                                    ) : (
                                        <FaRegCopy />
                                    )}
                                </button>
                            </div>

                            <div className={styles.quickActionGroup}>
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.whatsappActionBtn}
                                    aria-label="WhatsApp Business"
                                >
                                    <FaWhatsapp className={styles.waIcon} />
                                    <span>
                                        {currentLang === "English"
                                            ? "WhatsApp Chat"
                                            : "WhatsApp ile Yazın"}
                                    </span>
                                </a>
                                <a
                                    href={`tel:${corporatePhoneRaw}`}
                                    className={styles.callActionBtn}
                                    aria-label={
                                        currentLang === "English"
                                            ? "Call company phone"
                                            : "Şirket hattını ara"
                                    }
                                >
                                    <FaPhone className={styles.callIcon} />
                                    <span>
                                        {currentLang === "English" ? "Call Now" : "Hemen Arayın"}
                                    </span>
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className={styles.flowShowcaseCard}>
                        <div className={styles.flowHeader}>
                            <h3>CADANCE FLOW</h3>
                            <span className={styles.flowPill}>CLIENT PORTAL</span>
                        </div>
                        <p>
                            {currentLang === "English"
                                ? "Track your project's phase, revisions, and real-time approvals via your exclusive client dashboard."
                                : "Projenizin aşamalarını, revizyonlarını ve anlık onay süreçlerini size özel müşteri panelinizden takip edin."}
                        </p>
                        <a
                            href="https://flow.cadancestudio.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.flowButton}
                        >
                            <span>
                                {currentLang === "English"
                                    ? "Go to Client Dashboard"
                                    : "Müşteri Paneline Git"}
                            </span>
                            <FaArrowRight />
                        </a>
                    </div>

                    <div className={styles.socialsContainer}>
                        <a
                            href="https://instagram.com/cadancestudio"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                            className={`${styles.socialLink} ${styles.socialIg}`}
                            title="Instagram"
                        >
                            <FaInstagram />
                        </a>
                        <a
                            href="https://pinterest.com/cadancestudio"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Pinterest"
                            className={`${styles.socialLink} ${styles.socialPin}`}
                            title="Pinterest"
                        >
                            <FaPinterest />
                        </a>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="WhatsApp Business"
                            className={`${styles.socialLink} ${styles.socialWa}`}
                            title="WhatsApp Business"
                        >
                            <FaWhatsapp />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactClient;
