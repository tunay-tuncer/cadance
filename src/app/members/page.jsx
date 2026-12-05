import MembersClient from "../../components/membersPageComponents/MembersClient";
import seoConfig from "../../config/seoConfig";

const seoData = seoConfig["Türkçe"].MEMBERS;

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

export default function MembersPage() {
    return <MembersClient />;
}
