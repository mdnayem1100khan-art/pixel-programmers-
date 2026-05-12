import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import IntroStory from "@/components/IntroStory";
import ProblemCards from "@/components/ProblemCards";
import Transition from "@/components/Transition";
import SolutionPreview from "@/components/SolutionPreview";
import Vision from "@/components/Vision";
import FinalSection from "@/components/FinalSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <IntroStory />
        <ProblemCards />
        <Transition />
        <SolutionPreview />
        <Vision />
        <FinalSection />
      </main>
      <Footer />
    </>
  );
}
