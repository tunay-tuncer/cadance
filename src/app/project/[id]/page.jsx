import { cache } from "react";
import { notFound } from "next/navigation";
import ProjectClient from "../../../components/projectPageComponents/ProjectClient";
import seoConfig from "../../../config/seoConfig";
import supabaseClient from "../../../config/supabaseClient";

export const revalidate = 60;

const getProjectById = cache(async (id) => {
    try {
        const { data, error } = await supabaseClient
            .from("cadance_projects")
            .select("*")
            .eq("id", id)
            .single();

        if (error || !data) return null;
        return data;
    } catch {
        return null;
    }
});

export async function generateMetadata({ params }) {
    const { id } = await params;
    const project = await getProjectById(id);
    const fallbackSeo = seoConfig["Türkçe"].PROJECT;

    if (!project) {
        return {
            title: fallbackSeo.title,
            description: fallbackSeo.description,
        };
    }

    const title = `${project.projectName} | Cadance Studio`;
    const description =
        (typeof project.description === "string"
            ? project.description
            : project.description?.["Türkçe"] || project.description?.English) ||
        fallbackSeo.description;
    const coverImage = project.projectPictureUrl?.[0] || fallbackSeo.ogImage;
    const canonical = `${seoConfig.domain}/project/${project.id}`;

    return {
        title,
        description,
        keywords: Array.isArray(project.tags) && project.tags.length > 0
            ? project.tags.join(", ")
            : fallbackSeo.keywords,
        openGraph: {
            type: "article",
            title,
            description,
            url: canonical,
            images: [{ url: coverImage, alt: project.projectName }],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [coverImage],
        },
        alternates: {
            canonical,
        },
    };
}

export default async function ProjectPage({ params }) {
    const { id } = await params;
    const project = await getProjectById(id);

    if (!project) {
        notFound();
    }

    return <ProjectClient initialProject={project} />;
}
