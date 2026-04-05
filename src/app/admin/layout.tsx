import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-black text-gray-100">
            {/* Sidebar - Desktop */}
            <Sidebar />

            <div className="flex-1 flex flex-col">
                {/* Top Header */}
                <Header />

                {/* Main Content Area */}
                <main className="p-8 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}