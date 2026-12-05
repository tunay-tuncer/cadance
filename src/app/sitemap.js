import seoConfig from "../config/seoConfig";
import supabaseClient from "../config/supabaseClient";

export default async function sitemap() {
    const baseUrl = seoConfig.domain;

    const staticRoutes = ["/", "/portfolio", "/members", "/contact"].map((path) => ({
        url: `${baseUrl}${path}`,
        lastModified: new Date(),
        changeFrequency: path === "/portfolio" ? "weekly" : "monthly",
        priority: path === "/" ? 1 : 0.8,
    }));

    try {
        const { data } = await supabaseClient
            .from("cadance_projects")
            .select("id")
            .order("display_order", { ascending: true, nullsFirst: false })
            .order("id", { ascending: true });

        const projectRoutes = (data || []).map((project) => ({
            url: `${baseUrl}/project/${project.id}`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.7,
        }));

        return [...staticRoutes, ...projectRoutes];
    } catch {
        return staticRoutes;
    }
}
