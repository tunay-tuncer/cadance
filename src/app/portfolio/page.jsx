import PortfolioClient from "../../components/portfolioPageComponents/PortfolioClient";
import seoConfig from "../../config/seoConfig";
import supabaseClient from "../../config/supabaseClient";

export const revalidate = 60;

const seoData = seoConfig["Türkçe"].PORTFOLIO;

export const metadata = {
    title: seoData.title,
    description: seoData.description,
    keywords: seoData.keywords,
    openGraph: {
        title: seoData.ogTitle,
        description: seoData.ogDescription,
        url: seoData.canonical,
        images: [{ url: seoData.ogImage }],
    },
    twitter: {
        card: "summary_large_image",
        title: seoData.ogTitle,
        description: seoData.ogDescription,
        images: [seoData.ogImage],
    },
    alternates: {
        canonical: seoData.canonical,
    },
};

export default async function PortfolioPage() {
    let initialProjects = [];
    try {
        const { data } = await supabaseClient
            .from("cadance_projects")
            .select("*")
            .eq("isArchitecture", true)
            .order("display_order", { ascending: true, nullsFirst: false })
            .order("id", { ascending: true })
            .range(0, 4);
        initialProjects = data || [];
    } catch {
        initialProjects = [];
    }

    return <PortfolioClient initialProjects={initialProjects} />;
}
