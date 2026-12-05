import NotFound from "../components/projectPageComponents/NotFound";
import seoConfig from "../config/seoConfig";

const seoData = seoConfig["Türkçe"].NOTFOUND;

export const metadata = {
    title: seoData.title,
    description: seoData.description,
    robots: { index: false, follow: false },
};

export default function NotFoundPage() {
    return <NotFound />;
}
