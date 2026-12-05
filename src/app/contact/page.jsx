import ContactClient from "../../components/contactPageComponents/ContactClient";
import seoConfig from "../../config/seoConfig";

const seoData = seoConfig["Türkçe"].CONTACT;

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

export default function ContactPage() {
    return <ContactClient />;
}
