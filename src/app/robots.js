import seoConfig from "../config/seoConfig";

export default function robots() {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/admin"],
            },
        ],
        sitemap: `${seoConfig.domain}/sitemap.xml`,
    };
}
