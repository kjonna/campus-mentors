
import Navbar from "../components/Navbar";

export default function DiscoverPage() {
    const mentors = [
        {
            name: "Maya Chen",
            title: "Product Designer",
            organization: "Studio North",
            topics: "UX Design, Portfolio Development",
            format: "Video call and chat",
            initials: "MC",
        },
        {
            name: "James Wilson",
            title: "Software Engineer",
            organization: "Tech Solutions",
            topics: "Web Development, JavaScript",
            format: "Video call",
            initials: "JW",
        },
        {
            name: "Sophia Patel",
            title: "Data Analyst",
            organization: "DataWorks",
            topics: "Data Science, Career Planning",
            format: "Chat and video call",
            initials: "SP",
        },
    ];

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-[#faf9f4] px-6 py-10">
                <div className="max-w-7xl mx-auto">

                    <div className="mb-8">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#b83e30]">
                            Student workspace
                        </p>

                        <h1 className="text-4xl font-serif text-[#292923] mt-2">
                            Discover mentors
                        </h1>

                        <p className="text-gray-600 mt-2">
                            Find people who can help you explore your interests and goals.
                        </p>
                    </div>

                    {/* Search and filters */}
                    <section className="bg-white border border-gray-200 rounded-xl p-5 mb-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Search mentors
                                </label>
                                <input
                                    type="text"
                                    placeholder="Search by name, skill, or topic..."
                                    className="w-full border border-gray-200 rounded-lg px-3 py-3 text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Mentorship format
                                </label>
                                <select className="w-full border border-gray-200 rounded-lg px-3 py-3 text-sm bg-white">
                                    <option>All formats</option>
                                    <option>Video call</option>
                                    <option>Chat</option>
                                </select>
                            </div>

                        </div>
                    </section>

                    {/* Mentor listings */}
                    <div className="flex justify-between items-center mb-5">
                        <h2 className="text-2xl font-serif text-[#292923]">
                            Recommended mentors
                        </h2>
                        <p className="text-sm text-gray-500">
                            {mentors.length} mentors
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {mentors.map((mentor) => (
                            <article
                                key={mentor.name}
                                className="bg-white border border-gray-200 rounded-xl p-6"
                            >
                                <div className="w-14 h-14 rounded-full bg-[#f8e4dc] flex items-center justify-center text-lg font-bold text-[#963126]">
                                    {mentor.initials}
                                </div>

                                <h3 className="text-xl font-semibold text-[#292923] mt-4">
                                    {mentor.name}
                                </h3>

                                <p className="text-sm text-gray-600 mt-1">
                                    {mentor.title} · {mentor.organization}
                                </p>

                                <div className="border-t border-gray-100 mt-5 pt-4">
                                    <p className="text-xs uppercase tracking-wide text-gray-500 font-semibold">
                                        Mentoring topics
                                    </p>

                                    <p className="text-sm text-gray-700 mt-2">
                                        {mentor.topics}
                                    </p>

                                    <p className="text-sm text-gray-600 mt-4">
                                        {mentor.format}
                                    </p>
                                </div>

                                <button className="w-full bg-[#b83e30] text-white rounded-lg py-3 mt-5 text-sm font-semibold">
                                    View profile
                                </button>
                            </article>
                        ))}
                    </div>

                </div>
            </main>
        </>
    );
}
