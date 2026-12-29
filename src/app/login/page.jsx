
import Link from "next/link";

export default function LoginPage() {
    return (
        <main className="min-h-screen bg-[#faf8f3] text-[#292b26]">

            {/* HEADER */}
            <header className="flex items-center justify-between bg-white px-6 md:px-16 py-5 border-b border-[#e9e3d9]">

                <h1 className="text-2xl font-bold">
                    <span className="bg-[#b83e30] text-white rounded-lg px-2 py-1 mr-2">
                        ✦
                    </span>
                    CampusMentor
                </h1>

                <p className="hidden md:block text-xs font-semibold">
                    MENTORSHIP FOR STUDENTS
                </p>

                <p className="text-sm">
                    New here?
                    <Link
                        href="/register"
                        className="ml-2 text-[#b83e30] font-bold"
                    >
                        Create an account →
                    </Link>
                </p>

            </header>

            {/* MAIN CONTENT */}
            <section className="max-w-6xl mx-auto px-5 py-10 md:py-16">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">

                    {/* LEFT: LOGIN FORM */}
                    <div className="bg-white border border-[#e9e3d9] rounded-2xl p-6 md:p-8">

                        <p className="text-xs font-bold text-[#b83e30] mb-2">
                            GET STARTED
                        </p>

                        <h2 className="text-4xl font-serif mb-2">
                            Welcome back
                        </h2>

                        <p className="text-sm text-[#68685f] mb-6">
                            Log in to manage your profile and mentorship sessions.
                        </p>

                        <form>

                            {/* EMAIL */}
                            <label className="block text-sm font-semibold mb-2">
                                Email address
                            </label>

                            <input
                                type="email"
                                placeholder="you@example.com"
                                required
                                className="w-full border border-[#e9e3d9] rounded-lg p-3 text-sm mb-4 focus:outline-none focus:border-[#b83e30]"
                            />

                            {/* PASSWORD */}
                            <label className="block text-sm font-semibold mb-2">
                                Password
                            </label>

                            <input
                                type="password"
                                placeholder="Enter your password"
                                required
                                className="w-full border border-[#e9e3d9] rounded-lg p-3 text-sm focus:outline-none focus:border-[#b83e30]"
                            />

                            {/* FORGOT PASSWORD */}
                            <div className="mt-3 mb-5">
                                <Link
                                    href="/forgot-password"
                                    className="text-xs font-semibold text-[#b83e30]"
                                >
                                    Forgot password?
                                </Link>
                            </div>

                            {/* LOGIN BUTTON */}
                            <button
                                type="submit"
                                className="w-full bg-[#b83e30] hover:bg-[#9e3328] text-white font-semibold text-sm py-3 rounded-lg"
                            >
                                Log in
                            </button>

                        </form>

                        {/* REGISTER LINK */}
                        <p className="text-sm text-[#b83e30] font-semibold mt-5">
                            New to CampusMentor?{" "}
                            <Link href="/register">
                                Create an account →
                            </Link>
                        </p>

                    </div>

                    {/* RIGHT: PROMOTIONAL SECTION */}
                    <div className="overflow-hidden rounded-2xl bg-[#293b30]">

                        <div className="p-7 md:p-8 text-white">

                            <p className="text-xs font-semibold text-[#ded6c7] mb-3">
                                MENTOR / MENTORSHIP
                            </p>

                            <h2 className="text-3xl md:text-4xl font-serif leading-tight mb-3">
                                Good advice changes
                                what feels possible.
                            </h2>

                            <p className="text-sm text-[#e0e5df]">
                                Talk to a professional who's been where you are.
                            </p>

                        </div>

                        <img
                            src="/images/mentorship.jpg"
                            alt="A student talking with a mentor"
                            className="w-full h-64 md:h-72 object-cover"
                        />

                    </div>

                </div>

            </section>

            {/* FOOTER */}
            <footer className="bg-[#efede5] px-6 md:px-16 py-8">

                <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-5 text-xs">

                    <p className="font-bold">
                        / CAREER MENTORSHIP
                    </p>

                    <div className="flex gap-5">
                        <a href="#">Help center</a>
                        <a href="#">Safety & reporting</a>
                        <a href="#">Privacy</a>
                    </div>

                </div>

            </footer>

        </main>
    );
}
