
import Link from "next/link";
import Image from "next/image";

export default function HeroBanner() {
    return (
        <section className="max-w-7xl mx-auto px-6 py-8">

            <div className="bg-[#f9e2d8] rounded-2xl p-6 md:p-7
                      grid grid-cols-1 md:grid-cols-2 gap-6 items-center">

                {/* Left side - Text */}
                <div>

                    <p className="text-xs font-bold tracking-widest
                        text-[#a23c30] mb-4">
                        THE CAREER MENTORSHIP CLUB
                    </p>

                    <h1 className="text-4xl md:text-5xl font-serif
               leading-tight mb-5 text-[#292923]">
                        Big questions.
                        <br />
                        Real conversations.
                    </h1>

                    <p className="text-sm text-gray-600 leading-6 mb-5">
                        Explore career paths and get candid advice in one-on-one
                        conversations with professionals who remember what it's
                        like to be starting out.
                    </p>

                    {/* Buttons */}
                    <div className="flex gap-3">

                        <Link
                            href="/register"
                            className="bg-[#b83e30] text-white px-5 py-3
                         rounded-lg text-sm font-semibold
                         hover:bg-[#963126]"
                        >
                            Create an account
                        </Link>

                        <Link
                            href="/login"
                            className="bg-white border border-gray-300
                         px-5 py-3 rounded-lg text-sm font-semibold
                         hover:bg-gray-100"
                        >
                            Log in
                        </Link>

                    </div>

                </div>

                {/* Right side - Image */}
                <div className="relative w-full h-64 md:h-72">

                    <Image
                        src="/images/mentorship.png"
                        alt="Students having a mentorship conversation"
                        fill
                        className="object-cover rounded-xl"
                    />

                </div>

            </div>

        </section>
    );
}
