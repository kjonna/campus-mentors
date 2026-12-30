
import Link from "next/link";

export default function LandingFooter() {
    return (
        <footer className="bg-[#183b32] text-white py-10 px-6">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8">

                <div>
                    <h2 className="text-2xl font-bold">Campus Mentors</h2>
                    <p className="text-gray-300 mt-2 max-w-sm">
                        Building connections. Sharing experiences. Inspiring futures.
                    </p>
                </div>

                <div className="flex flex-col gap-3">
                    <h3 className="font-semibold">Explore</h3>
                    <Link href="/register" className="text-gray-300 hover:text-white">
                        Create an account
                    </Link>
                    <Link href="/login" className="text-gray-300 hover:text-white">
                        Log in
                    </Link>
                </div>

            </div>

            <div className="max-w-7xl mx-auto border-t border-white/20 mt-8 pt-5 text-center text-sm text-gray-300">
                © {new Date().getFullYear()} Campus Mentors. All rights reserved.
            </div>
        </footer>
    );
}
