
import LandingNavbar from "./components/LandingNavbar";
import HeroBanner from "./components/HeroBanner";
import PlatformFeatures from "./components/PlatformFeatures";
import HowItWorks from "./components/HowItWorks";
import LandingCTA from "./components/LandingCTA";
import LandingFooter from "./components/LandingFooter";

export default function LandingPage() {
    return (
        <>
            <LandingNavbar />
            <main className="min-h-screen bg-[#faf9f4]">
                <HeroBanner />
                <PlatformFeatures />
                <HowItWorks />
                <LandingCTA />
                <LandingFooter />
            </main>
        </>
    );
}
