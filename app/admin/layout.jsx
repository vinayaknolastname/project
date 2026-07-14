import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
    title: "GoCart - Admin",
    description: "GoCart admin dashboard",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <AdminLayout>
                {children}
            </AdminLayout>
        </>
    );
}
