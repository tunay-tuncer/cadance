"use client";

// DEPENDENCIES
import { useEffect, useContext, useRef, useState } from "react";
import { useParams } from "next/navigation";
import styles from "../../styles/Project.module.css";
import supabaseClient from "../../config/supabaseClient";
import { ProjectContext } from "../../context/ProjectContext";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Loader from "../Loader.jsx";

const LABELS = {
    English: {
        clientLabel: "CLIENT",
        locationLabel: "LOCATION",
        yearLabel: "YEAR",
    },
    Türkçe: {
        clientLabel: "MÜŞTERİ",
        locationLabel: "KONUM",
        yearLabel: "YIL",
    },
};

const SlickSlider = ({ initialProject = null }) => {
    const { setSelectedProject, selectedLanguage } = useContext(ProjectContext);
    const params = useParams();
    const projectId = params?.id;

    const [project, setProject] = useState(initialProject);
    const [isLoading, setIsLoading] = useState(!initialProject);
    const sliderRef = useRef(null);
    const [viewportWidth, setViewportWidth] = useState(1024);

    const currentLang = LABELS[selectedLanguage] ? selectedLanguage : "English";

    useEffect(() => {
        if (initialProject) {
            setProject(initialProject);
            setSelectedProject(initialProject);
            setIsLoading(false);
            return;
        }
        if (!projectId) return;

        let cancelled = false;
        const getProject = async () => {
            setIsLoading(true);
            const { data, error } = await supabaseClient
                .from("cadance_projects")
                .select()
                .eq("id", projectId)
                .single();

            if (cancelled) return;
            if (error) {
                console.error(error);
                setIsLoading(false);
                return;
            }
            if (data) {
                setProject(data);
                setSelectedProject(data);
                setIsLoading(false);
            }
        };

        getProject();
        return () => {
            cancelled = true;
        };
    }, [projectId, initialProject, setSelectedProject]);

    useEffect(() => {
        const onResize = () => setViewportWidth(window.innerWidth);
        onResize();
        window.addEventListener("resize", onResize, { passive: true });
        return () => window.removeEventListener("resize", onResize);
    }, []);

    const isMobile = viewportWidth <= 768;

    const settings = {
        className: "slider",
        dots: false,
        infinite: false,
        centerMode: false,
        variableWidth: !isMobile,
        slidesToShow: isMobile ? 3 : 1,
        slidesToScroll: 1,
        arrows: true,
        vertical: isMobile,
        verticalSwiping: true,
        swipeToSlide: true,
        speed: 300,
    };

    if (!project || isLoading) {
        return <Loader />;
    }

    return (
        <div className={styles.mainSlider} ref={sliderRef}>
            <Slider key={isMobile ? "vertical" : "horizontal"} {...settings}>
                <div className={styles.slide}>
                    <div className={styles.projectDetailsContainer}>
                        <h1>{project?.projectName}</h1>
                        <p>{LABELS[currentLang].clientLabel}</p>
                        <p className={styles.slideText}>{project?.client}</p>
                        <p>{LABELS[currentLang].locationLabel}</p>
                        <p className={styles.slideText}>{project?.location}</p>
                        <p>{LABELS[currentLang].yearLabel}</p>
                        <p className={styles.slideText}>{project?.year}</p>
                    </div>
                    {project?.description && (
                        <div className={styles.projectDescriptionContainer}>
                            {typeof project.description === "string"
                                ? project.description
                                : project.description?.[currentLang]}
                        </div>
                    )}
                </div>

                {project?.projectPictureUrl &&
                    project.projectPictureUrl.map((picture, id) => (
                        <div className={styles.slide} key={id}>
                            <img
                                src={picture}
                                onDragStart={(e) => e.preventDefault()}
                                alt={`${project?.projectName || "Project"} - ${id + 1}`}
                                loading="lazy"
                            />
                        </div>
                    ))}
            </Slider>
        </div>
    );
};

export default SlickSlider;
