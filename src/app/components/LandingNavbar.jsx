
import Link from "next/link";

export default function LandingNavbar() {
    return (
        <header className="bg-white text-[#292923] border-b border-[#e9e3d9]">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Campus Mentors Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <span className="bg-[#b83e30] text-white rounded-md px-2 py-1">
                        ✦
                    </span>

                    <span className="font-bold text-xl">
                        Campus Mentors
                    </span>
                </Link>

                {/* Center Heading */}
                <p className="hidden md:block text-xs tracking-widest">
                    CAREER MENTORSHIP
                </p>

                {/* Login Button */}
                <Link
                    href="/login"
                    className="border border-[#d8d0c5] rounded-lg px-5 py-2 text-sm font-semibold hover:bg-[#f8e5dc]"
                >
                    Log in
                </Link>

            </div>
        </header>
    );
}
