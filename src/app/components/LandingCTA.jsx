
import Link from "next/link";

export default function LandingCTA() {
    return (
        <section className="bg-[#faf9f4] py-16 px-6">
            <div className="max-w-5xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-[#292923]">
                    Your next conversation could open a new door.
                </h2>

                <p className="mt-5 text-gray-600 max-w-2xl mx-auto">
                    Whether you want to share your experience or learn from someone
                    else's journey, Campus Mentors is a place to start.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href="/register"
                        className="bg-[#b83e30] text-white px-7 py-3 rounded-lg font-semibold hover:bg-[#963126]"
                    >
                        Create an account
                    </Link>

                    <Link
                        href="/login"
                        className="border border-[#292923] text-[#292923] px-7 py-3 rounded-lg font-semibold hover:bg-gray-100"
                    >
                        Log in
                    </Link>
                </div>
            </div>
        </section>
    );
}
