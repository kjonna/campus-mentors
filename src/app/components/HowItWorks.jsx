
export default function HowItWorks() {
    const steps = [
        {
            number: "01",
            title: "Create an account",
            description:
                "Sign up as a mentor or mentee and tell us about your interests and goals.",
        },
        {
            number: "02",
            title: "Find a mentor",
            description:
                "Explore profiles and connect with students who share your interests.",
        },
        {
            number: "03",
            title: "Book a conversation",
            description:
                "Schedule a chat or video session and learn from real experiences.",
        },
    ];

    return (
        <section className="bg-[#183b32] text-white py-16 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <p className="text-sm uppercase tracking-widest text-[#d5c49a] mb-3">
                        Getting started
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold">
                        How mentorship works
                    </h2>

                    <p className="mt-4 text-gray-200 max-w-2xl mx-auto">
                        Meaningful connections begin with three simple steps.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {steps.map((step) => (
                        <div
                            key={step.number}
                            className="border border-white/20 rounded-xl p-7"
                        >
                            <p className="text-3xl font-bold text-[#d5c49a] mb-5">
                                {step.number}
                            </p>

                            <h3 className="text-xl font-semibold mb-3">
                                {step.title}
                            </h3>

                            <p className="text-gray-200 leading-relaxed">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
