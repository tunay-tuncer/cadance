"use client";

import { createContext, useState } from "react";
import logo from "../assets/LogoBluePNG.png";

// REACT ICONS
import { TiSocialLinkedin, TiSocialPinterest } from "react-icons/ti";
import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa6";

export const ProjectContext = createContext({});

const logoSrc = typeof logo === "string" ? logo : logo.src;

export const ProjectContextProvider = ({ children }) => {
    const [selectedNavItem, setSelectedNavItem] = useState("");
    const [selectedLanguage, setSelectedLanguage] = useState("Türkçe");

    const navbarItems = [
        { logo: logoSrc, id: "video", path: "/" },
        { nameTr: "HAKKINDA", nameEn: "ABOUT", id: "about", path: "/" },
        { nameTr: "REFERANSLAR", nameEn: "REFERENCES", id: "references", path: "/" },
        { nameTr: "SÜREÇ", nameEn: "PROCESS", id: "process", path: "/" },
        { nameTr: "ÜYELER", nameEn: "MEMBERS", id: "members", path: "/members" },
        { nameTr: "İLETİŞİM", nameEn: "CONTACT US", id: "contact", path: "/contact" },
        { nameTr: "PORTFOLYO", nameEn: "PORTFOLIO", id: "portfolio", path: "/portfolio" },
        { nameTr: "FLOW", nameEn: "FLOW", id: "flow", path: "https://flow.cadancestudio.com", external: true }
    ];

    const socialMedia = [
        { icon: <FaInstagram />, url: "https://www.instagram.com/cadancestudio/", label: "Instagram" },
        { icon: <TiSocialPinterest />, url: "https://tr.pinterest.com/cadancestudio/", label: "Pinterest" },
        { icon: <FaWhatsapp />, url: "https://wa.me/905330927735", label: "WhatsApp" },
        { icon: <TiSocialLinkedin />, url: "https://www.linkedin.com", label: "LinkedIn" }
    ];

    const [isArchitecture, setIsArchitecture] = useState(true);
    const [selectedProject, setSelectedProject] = useState({});

    return (
        <ProjectContext.Provider
            value={{
                selectedNavItem,
                setSelectedNavItem,
                selectedLanguage,
                setSelectedLanguage,
                navbarItems,
                socialMedia,
                isArchitecture,
                setIsArchitecture,
                selectedProject,
                setSelectedProject,
            }}
        >
            {children}
        </ProjectContext.Provider>
    );
};
