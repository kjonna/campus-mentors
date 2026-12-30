
export default function PlatformFeatures() {

    return (

        <section className="max-w-7xl mx-auto px-6 py-10">

            {/* Section heading */}
            <div className="mb-6">

                <p className="text-xs font-bold tracking-widest text-[#a23c30] mb-2">
                    THE PLATFORM
                </p>

                <h2 className="text-3xl font-serif text-[#292923]">
                    What Campus Mentors offers
                </h2>

            </div>


            {/* Feature cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">


                {/* Card 1 */}
                <div className="bg-white border border-[#e9e3d9] rounded-xl p-5">

                    <span className="inline-block bg-[#f5eee5] text-[#514b42] text-xs font-bold px-2 py-1 mb-3">
                        EXPLORE
                    </span>

                    <h3 className="text-xl font-serif text-[#292923] mb-2">
                        See what’s possible
                    </h3>

                    <p className="text-sm text-[#66615a] leading-6">
                        Hear what different jobs are really like from people who do them.
                    </p>

                </div>


                {/* Card 2 */}
                <div className="bg-white border border-[#e9e3d9] rounded-xl p-5">

                    <span className="inline-block bg-[#edf0e9] text-[#394b3c] text-xs font-bold px-2 py-1 mb-3">
                        GET GUIDANCE
                    </span>

                    <h3 className="text-xl font-serif text-[#292923] mb-2">
                        Talk through a next step
                    </h3>

                    <p className="text-sm text-[#66615a] leading-6">
                        Bring questions about majors, internships, or a career decision to a one-on-one conversation.
                    </p>

                </div>


                {/* Card 3 */}
                <div className="bg-white border border-[#e9e3d9] rounded-xl p-5">

                    <span className="inline-block bg-[#f5eee5] text-[#514b42] text-xs font-bold px-2 py-1 mb-3">
                        GIVE BACK
                    </span>

                    <h3 className="text-xl font-serif text-[#292923] mb-2">
                        Share what you’ve learned
                    </h3>

                    <p className="text-sm text-[#66615a] leading-6">
                        If you’re a professional, help students make sense of the choices you once faced.
                    </p>

                </div>


            </div>

        </section>

    );

}
