"use client";

import { useEffect, useContext } from "react";
import { ProjectContext } from "../../context/ProjectContext";
import Navbar from "../Navbar";
import Landing from "./Landing";
import About from "./About";
import References from "./References";
import Flow from "./Flow";
import Process from "./Process";
import ScrollToTopButton from "../ScrollToTopButton";
import Footer from "../Footer";

const HomeClient = () => {
    const { selectedNavItem, setSelectedNavItem } = useContext(ProjectContext);

    useEffect(() => {
        if (!selectedNavItem) return;

        const frame = requestAnimationFrame(() => {
            if (selectedNavItem === "video") {
                window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
            } else {
                const element = document.getElementById(selectedNavItem);
                if (element) {
                    window.scrollTo({
                        top: element.offsetTop,
                        left: 0,
                        behavior: "smooth",
                    });
                }
            }
            setSelectedNavItem("");
        });

        return () => cancelAnimationFrame(frame);
    }, [selectedNavItem, setSelectedNavItem]);

    return (
        <div className="home-main-container">
            <Navbar />
            <Landing />
            <About />
            <References />
            <Flow />
            <Process />
            <ScrollToTopButton />
            <Footer />
        </div>
    );
};

export default HomeClient;
