import { Montserrat } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ProjectContextProvider } from "../context/ProjectContext";
import seoConfig from "../config/seoConfig";
import "./globals.css";

const montserrat = Montserrat({
    subsets: ["latin", "latin-ext"],
    weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
    variable: "--font-montserrat",
    display: "swap",
});

const defaultSeo = seoConfig["Türkçe"].HOME;

export const metadata = {
    metadataBase: new URL(seoConfig.domain),
    title: {
        default: defaultSeo.title,
        template: "%s",
    },
    description: defaultSeo.description,
    keywords: defaultSeo.keywords,
    icons: {
        icon: "/logo.png",
    },
    openGraph: {
        type: "website",
        url: defaultSeo.canonical,
        siteName: "Cadance Studio",
        title: defaultSeo.ogTitle,
        description: defaultSeo.ogDescription,
        images: [
            {
                url: defaultSeo.ogImage,
                alt: "Cadance Studio",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: defaultSeo.ogTitle,
        description: defaultSeo.ogDescription,
        images: [defaultSeo.ogImage],
    },
    alternates: {
        canonical: defaultSeo.canonical,
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="tr" className={montserrat.variable}>
            <body>
                <ProjectContextProvider>
                    <div className="main-container">{children}</div>
                </ProjectContextProvider>
                <Analytics />
            </body>
        </html>
    );
}
