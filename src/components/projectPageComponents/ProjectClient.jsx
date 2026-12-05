"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import styles from "../../styles/Project.module.css";

import Navbar from "../Navbar";
import VerticalSlider from "./VerticalSlider";
import BackButton from "./BackButton";
import Footer from "../Footer";
import ScrollToTopButton from "../ScrollToTopButton";
import Loader from "../Loader";

const SlickSlider = dynamic(() => import("./SlickSlider"), {
    ssr: false,
    loading: () => <Loader />,
});

const ProjectClient = ({ initialProject = null }) => {
    const [viewportWidth, setViewportWidth] = useState(1024);

    useEffect(() => {
        const onResize = () => setViewportWidth(window.innerWidth);
        onResize();
        window.addEventListener("resize", onResize, { passive: true });
        return () => window.removeEventListener("resize", onResize);
    }, []);

    const isMobile = viewportWidth <= 768;

    return (
        <div className={styles.projectMainContainer}>
            <Navbar />

            {isMobile ? (
                <VerticalSlider initialProject={initialProject} />
            ) : (
                <SlickSlider initialProject={initialProject} />
            )}

            <BackButton />
            <Footer />
            <ScrollToTopButton />
        </div>
    );
};

export default ProjectClient;
