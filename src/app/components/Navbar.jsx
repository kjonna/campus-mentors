import Link from "next/link";

export default function Navbar() {
    return (
        <header className="w-full bg-white border-b border-[#e9e3d9]">

            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo */}
                <Link href="/discover" className="flex items-center gap-2">
                    <span className="bg-[#b83e30] text-white rounded-md px-2 py-1">
                        ✦
                    </span>

                    <span className="font-bold text-xl">
                        CampusMentor
                    </span>
                </Link>

                {/* Navigation links */}
                <nav className="flex items-center gap-8 text-sm">

                    <Link href="/discover" className="text-[#b83e30] font-semibold">
                        Discover
                    </Link>

                    <Link href="/sessions" className="text-gray-600 hover:text-[#b83e30]">
                        My sessions
                    </Link>

                    <Link href="/profile" className="text-gray-600 hover:text-[#b83e30]">
                        My profile
                    </Link>

                </nav>

                {/* Workspace */}
                <div className="bg-[#f8e5dc] text-sm rounded-full px-4 py-2">
                    Student workspace
                </div>

            </div>
        </header>
    );
}
