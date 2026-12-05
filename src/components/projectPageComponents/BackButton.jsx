"use client";

import Link from "next/link";
import styles from "../../styles/BackButton.module.css";
import { IoMdArrowBack } from "react-icons/io";

const BackButton = () => {
    return (
        <Link className={styles.backButtonDiv} href="/portfolio" aria-label="Back to portfolio">
            <IoMdArrowBack className={styles.backButton} />
        </Link>
    );
};

export default BackButton;
