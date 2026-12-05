"use client";

// DEPENDENCIES
import { useEffect, useState, useRef, useContext } from "react";
import { ProjectContext } from "../../context/ProjectContext";

// STYLES
import styles from "../../styles/Flow.module.css";

// REACT ICONS
import { HiMiniPencilSquare } from "react-icons/hi2";
import { LuFileInput, LuClapperboard } from "react-icons/lu";
import { FaRegNoteSticky } from "react-icons/fa6";
import { TbHexagon3D, TbTexture, TbExclamationCircle } from "react-icons/tb";
import { IoCameraOutline } from "react-icons/io5";
import { BsSendArrowUp } from "react-icons/bs";

const FLOW_CONTENT = {
    English: {
        projectDashboardText: "Your Project Dashboard",
        projectPhaseText: "Project Phase:",
        completeText: "Complete",
        nextStepText: "Next Milestone:",
        approvalText: "Approval Required:",
        clientInputText: "Client Data",
        clientInputApproval: "Sketches and Decisions",
        strategyAndMoodText: "Material Board",
        strategyAndMoodApproval: "Material Selections",
        drawingText: "2D Drawings",
        drawingApproval: "Plans",
        modellingText: "3D Modeling",
        modellingApproval: "Model Visualizations",
        texturingAndLightingText: "Texturing and Lighting",
        texturingAndLightingApproval: "Lighting Tone",
        renderingText: "Rendering Process",
        renderingApproval: "Panoramic Renders",
        postProductionText: "Post-Production",
        postProductionApproval: "LUT Settings",
        submitionText: "Delivery",
        submitionApproval: "Delivery Files",
    },
    Türkçe: {
        projectDashboardText: "Proje Kontrol Paneliniz",
        projectPhaseText: "Proje Aşaması:",
        completeText: "Tamamlandı",
        nextStepText: "Sonraki Hedef:",
        approvalText: "Onay Gereken:",
        clientInputText: "Müşteri Doneleri",
        clientInputApproval: "Eskiz ve kararlar",
        strategyAndMoodText: "Materyal Board",
        strategyAndMoodApproval: "Materyal Seçimleri",
        drawingText: "2D Çizimler",
        drawingApproval: "Planlar",
        modellingText: "3D Modelleme",
        modellingApproval: "Model Görüntüleri",
        texturingAndLightingText: "Doku ve Işıklandırma",
        texturingAndLightingApproval: "Işıklandırma tonu",
        renderingText: "Render Süreci",
        renderingApproval: "Panoramik Renderlar",
        postProductionText: "Post-Prodüksiyon",
        postProductionApproval: "LUT ayarları",
        submitionText: "Teslimat",
        submitionApproval: "Teslim dosyaları",
    },
};

const FlowRightSide = () => {
    const { selectedLanguage } = useContext(ProjectContext);
    const currentLang = FLOW_CONTENT[selectedLanguage] ? selectedLanguage : "English";
    const t = FLOW_CONTENT[currentLang];

    const [currentStep, setCurrentStep] = useState(0);
    const [percentage, setPercentage] = useState(0);
    const [degree, setDegree] = useState(0);
    const [animKey, setAnimKey] = useState(0);
    const [isIncrementing, setIsIncrementing] = useState(false);

    const allSteps = [
        { stepName: t.clientInputText, approvalName: t.clientInputApproval, percentageVal: 0, icon: <LuFileInput /> },
        { stepName: t.strategyAndMoodText, approvalName: t.strategyAndMoodApproval, percentageVal: 15, icon: <FaRegNoteSticky /> },
        { stepName: t.drawingText, approvalName: t.drawingApproval, percentageVal: 10, icon: <HiMiniPencilSquare /> },
        { stepName: t.modellingText, approvalName: t.modellingApproval, percentageVal: 20, icon: <TbHexagon3D /> },
        { stepName: t.texturingAndLightingText, approvalName: t.texturingAndLightingApproval, percentageVal: 15, icon: <TbTexture /> },
        { stepName: t.renderingText, approvalName: t.renderingApproval, percentageVal: 15, icon: <LuClapperboard /> },
        { stepName: t.postProductionText, approvalName: t.postProductionApproval, percentageVal: 15, icon: <IoCameraOutline /> },
        { stepName: t.submitionText, approvalName: t.submitionApproval, percentageVal: 10, icon: <BsSendArrowUp /> },
    ];

    const targets = allSteps.map((_, i) =>
        allSteps.slice(0, i + 1).reduce((sum, step) => sum + step.percentageVal, 0)
    );

    const targetsRef = useRef(targets);
    useEffect(() => {
        targetsRef.current = targets;
    }, [targets]);

    useEffect(() => {
        let animationFrame;
        let timeout;
        let isMounted = true;

        let stepIndex = 0;
        let currentPct = 0;

        const runCycle = () => {
            if (!isMounted) return;

            const nextStepIndex = stepIndex === targetsRef.current.length - 1 ? 0 : stepIndex + 1;
            const targetPct = nextStepIndex === 0 ? 0 : targetsRef.current[nextStepIndex];

            setIsIncrementing(true);

            const duration = nextStepIndex === 0 ? 800 : 2000;
            const startTime = performance.now();
            const startPct = currentPct;

            const animate = (time) => {
                const elapsed = time - startTime;
                const progress = Math.min(elapsed / duration, 1);

                const easeProgress =
                    nextStepIndex === 0
                        ? progress < 0.5
                            ? 2 * progress * progress
                            : 1 - Math.pow(-2 * progress + 2, 2) / 2
                        : 1 - Math.pow(1 - progress, 3);

                const currentVal = startPct + (targetPct - startPct) * easeProgress;
                currentPct = currentVal;

                setPercentage(Math.round(currentVal));
                setDegree(360 * (currentVal / 100));

                if (progress < 1) {
                    animationFrame = requestAnimationFrame(animate);
                } else {
                    setIsIncrementing(false);
                    stepIndex = nextStepIndex;
                    setCurrentStep(stepIndex);
                    setAnimKey((k) => k + 1);

                    let pauseTime = 1500;
                    if (targetPct >= 100) {
                        pauseTime = 3000;
                    } else if (targetPct === 0) {
                        pauseTime = 500;
                    }

                    timeout = setTimeout(runCycle, pauseTime);
                }
            };
            animationFrame = requestAnimationFrame(animate);
        };

        timeout = setTimeout(runCycle, 1500);

        return () => {
            isMounted = false;
            cancelAnimationFrame(animationFrame);
            clearTimeout(timeout);
        };
    }, []);

    const nextStep = currentStep < allSteps.length - 1 ? currentStep + 1 : 0;

    return (
        <div className={styles.rightContainer}>
            <h1>{t.projectDashboardText}</h1>

            <div className={styles.contentContainer}>
                <div className={styles.progressBar}>
                    <div
                        className={styles.outerDiv}
                        style={{ "--degree": `${degree}deg`, transition: "none" }}
                    ></div>
                    <div className={styles.innerDiv}></div>
                    <div className={styles.progressTextContainer}>
                        <p className={`${styles.percentageText} ${isIncrementing ? styles.incrementing : ""}`}>
                            {`${percentage}%`}
                        </p>
                        <span
                            style={{
                                color: percentage === 100 ? "var(--accent)" : "inherit",
                                transition: "color 0.3s",
                            }}
                        >
                            {percentage === 100 ? `${t.completeText}!` : t.completeText}
                        </span>
                    </div>
                </div>

                <div className={styles.stepsContainer}>
                    <div className={styles.phaseContainer} key={`current-${animKey}`}>
                        <div className={styles.svgContainer} key={`svg-current-${animKey}`}>
                            {allSteps[currentStep].icon}
                        </div>
                        <div className={styles.phaseTextContainer}>
                            <p>{t.projectPhaseText}</p>
                            <h3>{allSteps[currentStep].stepName}</h3>
                        </div>
                    </div>

                    <div className={styles.phaseContainer}>
                        <div className={styles.svgContainer}>{allSteps[nextStep].icon}</div>
                        <div className={styles.phaseTextContainer}>
                            <p>{t.nextStepText}</p>
                            <h3>{allSteps[nextStep].stepName}</h3>
                        </div>
                    </div>

                    <div className={styles.phaseContainer}>
                        <div className={styles.svgContainer}>
                            <TbExclamationCircle />
                        </div>
                        <div className={styles.phaseTextContainer}>
                            <p>{t.approvalText}</p>
                            <h3>{allSteps[currentStep].approvalName}</h3>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FlowRightSide;
