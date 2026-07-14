import StoreLayout from "@/components/store/StoreLayout";

export const metadata = {
    title: "GoCart - Store Dashboard",
    description: "GoCart seller store dashboard",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <StoreLayout>
                {children}
            </StoreLayout>
        </>
    );
}
