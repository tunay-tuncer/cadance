"use client";

import { useContext, useEffect, useMemo, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { ProjectContext } from "../../context/ProjectContext";
import styles from "../../styles/Portfolio.module.css";
import supabaseClient from "../../config/supabaseClient";

import Navbar from "../Navbar";
import Filter from "./Filter";
import ScrollToTopButton from "../ScrollToTopButton";
import Footer from "../Footer";
import PortfolioSkeleton from "../projectPageComponents/PortfolioSkeleton";

const PAGE_SIZE = 5;

const PortfolioClient = ({ initialProjects = [] }) => {
    const { selectedNavItem, selectedLanguage, isArchitecture, setSelectedProject } =
        useContext(ProjectContext);

    const hasInitialForArch = isArchitecture && initialProjects.length > 0;
    const [projects, setProjects] = useState(hasInitialForArch ? initialProjects : []);
    const [searchText, setSearchText] = useState("");
    const [isLoading, setIsLoading] = useState(!hasInitialForArch);
    const [isFetchingMore, setIsFetchingMore] = useState(false);
    const [hasMore, setHasMore] = useState(
        hasInitialForArch ? initialProjects.length >= PAGE_SIZE : true
    );

    const isFetchingRef = useRef(false);
    const sentinelRef = useRef(null);
    const didUseInitialRef = useRef(hasInitialForArch);

    // Fetch when category changes or when search text changes
    useEffect(() => {
        // Skip initial client fetch if SSR already provided the first batch for Architecture
        if (didUseInitialRef.current && isArchitecture && !searchText.trim()) {
            didUseInitialRef.current = false;
            return;
        }
        didUseInitialRef.current = false;

        let isCancelled = false;
        let timer = null;

        const executeFetch = async () => {
            setIsLoading(true);
            setHasMore(true);
            isFetchingRef.current = true;

            let query = supabaseClient
                .from("cadance_projects")
                .select("*")
                .eq("isArchitecture", isArchitecture)
                .order("display_order", { ascending: true, nullsFirst: false })
                .order("id", { ascending: true });

            if (!searchText.trim()) {
                query = query.range(0, PAGE_SIZE - 1);
            }

            const { data, error } = await query;

            if (isCancelled) return;

            if (error) {
                console.error("Error fetching projects:", error);
                setProjects([]);
                setHasMore(false);
            } else if (data) {
                setProjects(data);
                if (searchText.trim() || data.length < PAGE_SIZE) {
                    setHasMore(false);
                } else {
                    setHasMore(true);
                }
            }
            setIsLoading(false);
            isFetchingRef.current = false;
        };

        if (searchText.trim()) {
            timer = setTimeout(executeFetch, 300);
        } else {
            executeFetch();
        }

        return () => {
            isCancelled = true;
            if (timer) clearTimeout(timer);
            isFetchingRef.current = false;
        };
    }, [isArchitecture, searchText]);

    // Fetch next batch of projects when scrolling near the bottom
    const loadMoreProjects = useCallback(async () => {
        if (isFetchingRef.current || !hasMore || isLoading || searchText.trim()) return;

        isFetchingRef.current = true;
        setIsFetchingMore(true);

        const from = projects.length;
        const to = from + PAGE_SIZE - 1;

        const { data, error } = await supabaseClient
            .from("cadance_projects")
            .select("*")
            .eq("isArchitecture", isArchitecture)
            .order("display_order", { ascending: true, nullsFirst: false })
            .order("id", { ascending: true })
            .range(from, to);

        if (error) {
            console.error("Error fetching more projects:", error);
        } else if (data) {
            if (data.length < PAGE_SIZE) {
                setHasMore(false);
            }
            setProjects((prev) => {
                const existingIds = new Set(prev.map((p) => p.id));
                const newItems = data.filter((p) => !existingIds.has(p.id));
                return [...prev, ...newItems];
            });
        }

        setIsFetchingMore(false);
        isFetchingRef.current = false;
    }, [hasMore, isLoading, searchText, projects.length, isArchitecture]);

    const loadMoreRef = useRef(loadMoreProjects);
    useEffect(() => {
        loadMoreRef.current = loadMoreProjects;
    }, [loadMoreProjects]);

    useEffect(() => {
        if (isLoading || isFetchingMore || !hasMore || searchText.trim()) return;

        const currentSentinel = sentinelRef.current;
        if (!currentSentinel) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const [entry] = entries;
                if (entry.isIntersecting) {
                    loadMoreRef.current?.();
                }
            },
            {
                root: null,
                rootMargin: "300px",
                threshold: 0,
            }
        );

        observer.observe(currentSentinel);

        return () => {
            observer.disconnect();
        };
    }, [isLoading, isFetchingMore, hasMore, searchText]);

    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth",
        });
    }, [selectedNavItem]);

    function handleProjectClick(clickedProjectId) {
        const clickedProject = projects.find((project) => project.id === clickedProjectId);
        if (clickedProject) {
            setSelectedProject(clickedProject);
        }
    }

    const filteredProjects = useMemo(() => {
        const list = Array.isArray(projects) ? projects : [];
        const q = (searchText || "").toLowerCase().trim();
        if (!q) return list;
        const terms = q.split(/\s+/);
        return list.filter((p) => {
            const tags = (p.tags || []).map((t) => String(t).toLowerCase());
            if (tags.length === 0) return false;
            return terms.every((term) => tags.some((tag) => tag.includes(term)));
        });
    }, [projects, searchText]);

    return (
        <div className={styles.portfolioPage}>
            <Navbar />

            <Filter searchText={searchText} setSearchText={setSearchText} />

            <ul className={styles.projectsMainContainer}>
                {isLoading ? (
                    <PortfolioSkeleton count={PAGE_SIZE} />
                ) : filteredProjects.length === 0 ? (
                    <li className={styles.noProjects}>
                        <p>
                            {selectedLanguage === "English" || selectedLanguage === "EN"
                                ? "No project found..."
                                : "Hiç proje bulunamadı..."}
                        </p>
                    </li>
                ) : (
                    <>
                        {filteredProjects.map((item) => (
                            <Link
                                href={`/project/${item.id}`}
                                className={styles.projectContainer}
                                key={item.id}
                                onClick={() => handleProjectClick(item.id)}
                            >
                                <img
                                    className={styles.projectImage}
                                    style={{ transform: `translateY(${item.imageYPosition}%)` }}
                                    src={item.projectPictureUrl?.[0]}
                                    alt={item.projectName || "Project"}
                                    loading="lazy"
                                />
                                <div className={styles.projectDescriptionContainer}>
                                    <h3>{item.projectName}</h3>
                                    <p>
                                        {selectedLanguage === "English" || selectedLanguage === "EN"
                                            ? "see details"
                                            : "detayları görüntüle"}
                                    </p>
                                </div>
                            </Link>
                        ))}

                        {isFetchingMore && <PortfolioSkeleton count={2} />}

                        {hasMore && !searchText.trim() && (
                            <li
                                ref={sentinelRef}
                                style={{
                                    height: "1px",
                                    listStyle: "none",
                                    opacity: 0,
                                    margin: 0,
                                    padding: 0,
                                }}
                                aria-hidden="true"
                            />
                        )}
                    </>
                )}
            </ul>

            <ScrollToTopButton />
            <Footer />
        </div>
    );
};

export default PortfolioClient;
