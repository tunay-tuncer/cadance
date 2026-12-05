import AdminClient from "../../components/admin/AdminClient";

export const metadata = {
    title: "Admin | Cadance Studio",
    robots: {
        index: false,
        follow: false,
    },
};

export default function AdminPage() {
    return <AdminClient />;
}
