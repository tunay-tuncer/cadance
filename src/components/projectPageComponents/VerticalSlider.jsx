"use client";

// DEPENDENCIES
import { useEffect, useContext, useState } from "react";
import { useParams } from "next/navigation";
import styles from "../../styles/Project.module.css";
import supabaseClient from "../../config/supabaseClient";
import { ProjectContext } from "../../context/ProjectContext";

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

const VerticalSlider = ({ initialProject = null }) => {
    const { setSelectedProject, selectedLanguage } = useContext(ProjectContext);
    const params = useParams();
    const projectId = params?.id;

    const [project, setProject] = useState(initialProject);
    const [isLoading, setIsLoading] = useState(!initialProject);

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

    return (
        <div className={`${styles.mainSlider} vs-container`} aria-label="Vertical carousel">
            {isLoading && <div className={styles.slide}>Loading...</div>}

            {!isLoading && project && (
                <>
                    <section
                        className={`${styles.slide} vs-slide`}
                        aria-roledescription="slide"
                        aria-label="Project details"
                    >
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
                    </section>

                    {project?.projectPictureUrl &&
                        project.projectPictureUrl.map((picture, id) => (
                            <section
                                className={`${styles.slide} vs-slide`}
                                key={id}
                                aria-roledescription="slide"
                                aria-label={`Image ${id + 1}`}
                            >
                                <img
                                    src={picture}
                                    alt={`${project?.projectName || "Project"} image ${id + 1}`}
                                    onDragStart={(e) => e.preventDefault()}
                                />
                            </section>
                        ))}
                </>
            )}
        </div>
    );
};

export default VerticalSlider;
