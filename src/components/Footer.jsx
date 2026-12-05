"use client";

import { useContext } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "../styles/Footer.module.css";
import GridBackground from "./GridBackground";
import { ProjectContext } from "../context/ProjectContext";

const Footer = () => {
    const pathname = usePathname();
    const { navbarItems, selectedLanguage, setSelectedNavItem, socialMedia } =
        useContext(ProjectContext);

    const handleNavClick = (e, item) => {
        if (item.path === "/") {
            if (pathname === "/") {
                e.preventDefault();
                if (item.id === "video") {
                    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
                } else {
                    const el = document.getElementById(item.id);
                    if (el) {
                        window.scrollTo({ top: el.offsetTop, left: 0, behavior: "smooth" });
                    }
                }
            } else {
                setSelectedNavItem(item.id);
            }
            return;
        }
        setSelectedNavItem(item.id);
    };

    return (
        <footer className={styles.footerMainContainer}>
            <div className={styles.footerLogoContainer}>
                {navbarItems.map(
                    (item) =>
                        item.logo && (
                            <Link
                                key={item.id}
                                href="/"
                                scroll={false}
                                className={styles.logo}
                                onClick={(e) => handleNavClick(e, item)}
                            >
                                <img className="logo" src={item.logo} alt="cadance-logo" />
                            </Link>
                        )
                )}

                <h1>CADANCE</h1>
            </div>

            <ul className={styles.footerNavItemsContainer}>
                {navbarItems.map((item) => {
                    if (item.logo) return null;
                    const label =
                        selectedLanguage === "English" ? item.nameEn : item.nameTr;

                    if (item.external) {
                        return (
                            <a
                                href={item.path}
                                key={item.id}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <li className={styles.navLi}>{label}</li>
                            </a>
                        );
                    }

                    return (
                        <Link
                            href={item.path}
                            key={item.id}
                            scroll={item.path !== "/"}
                            onClick={(e) => handleNavClick(e, item)}
                        >
                            <li className={styles.navLi}>{label}</li>
                        </Link>
                    );
                })}
            </ul>

            <div className={styles.socialMediaMainContainer}>
                {socialMedia.map((media, id) => (
                    <a
                        key={id}
                        href={media.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={media.label}
                    >
                        {media.icon}
                    </a>
                ))}

                <p className={styles.legalText}>
                    Legal and policies © 2026 CADANCE. All Rights Reserved.
                </p>
            </div>

            <GridBackground />
        </footer>
    );
};

export default Footer;
