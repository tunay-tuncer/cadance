"use client";

import { useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ProjectContext } from "../context/ProjectContext";
import styles from "../styles/Navbar.module.css";

import { IoChevronDown } from "react-icons/io5";

const Navbar = () => {
    const pathname = usePathname();
    const { navbarItems, setSelectedNavItem, selectedLanguage, setSelectedLanguage } =
        useContext(ProjectContext);
    const [isDroppedDown, setIsDroppedDown] = useState(false);

    const scrollToSection = (id) => {
        if (id === "video") {
            window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
            return;
        }
        const element = document.getElementById(id);
        if (element) {
            window.scrollTo({
                top: element.offsetTop,
                left: 0,
                behavior: "smooth",
            });
        }
    };

    const handleNavClick = (e, item) => {
        setIsDroppedDown(false);

        if (item.path === "/") {
            if (pathname === "/") {
                e.preventDefault();
                scrollToSection(item.id);
            } else {
                setSelectedNavItem(item.id);
            }
            return;
        }

        setSelectedNavItem(item.id);
    };

    const handleLanguageChange = (e) => {
        e.preventDefault();
        setSelectedLanguage((prev) => (prev === "Türkçe" ? "English" : "Türkçe"));
    };

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 768) {
                setIsDroppedDown(false);
            }
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <nav className={styles.navbar}>
            <div className={styles.leftContainer}>
                <Link
                    href="/"
                    scroll={false}
                    onClick={(e) => handleNavClick(e, navbarItems[0])}
                >
                    <img className="logo" src={navbarItems[0].logo} alt="cadance-logo" />
                </Link>
                <ul
                    className={styles.linkContainer}
                    style={{ transform: isDroppedDown ? "translateY(4rem)" : "" }}
                >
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
                <IoChevronDown
                    onClick={() => setIsDroppedDown((prev) => !prev)}
                    style={{ transform: isDroppedDown ? "rotateX(180deg)" : "" }}
                />
            </div>

            <div className={styles.rightContainer}>
                <div className={styles.languageDiv}>
                    <p onClick={(e) => handleLanguageChange(e)}>{selectedLanguage}</p>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
