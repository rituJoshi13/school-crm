export default function Header() {
    return (
        <header className="h-16 border-b border-gray-800 bg-gray-900/50 backdrop-blur-md sticky top-0 z-10 px-8 flex items-center justify-between">
            <div className="text-sm text-gray-400">
                Welcome back, <span className="text-white font-semibold">Administrator</span>
            </div>

            <div className="flex gap-4 items-center">
                <button className="p-2 text-gray-400 hover:text-white transition">
                    {/* Add a Bell icon here for notifications */}
                    <span className="sr-only">Notifications</span>
                    🔔
                </button>
                <button className="bg-red-900/20 text-red-400 px-3 py-1.5 rounded-md text-xs font-bold hover:bg-red-900/40 transition border border-red-900/50">
                    Sign Out
                </button>
            </div>
        </header>
    );
}