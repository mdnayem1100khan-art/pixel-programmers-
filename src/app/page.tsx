import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CourseCard } from "@/components/CourseCard";
import { Classics } from "@/components/Classics";
import { Footer } from "@/components/Footer";
import { Globe2, Users2, Trophy } from "lucide-react";

const featuredCourses = [
  {
    title: "The Architecture of Modern Strategy",
    instructor: "Dr. Alistair Thorne",
    category: "Leadership",
    rating: 4.9,
    image: "/course-1.jpg",
  },
  {
    title: "Renaissance Art & Modern Aesthetics",
    instructor: "Elena Vance",
    category: "Arts",
    rating: 4.8,
    image: "/course-2.jpg",
  },
  {
    title: "Global Economics in the Digital Age",
    instructor: "Marcus Aurelius II",
    category: "Economics",
    rating: 5.0,
    image: "/course-3.jpg",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <main>
        <Hero />

        {/* Impact Stats */}
        <section className="bg-charcoal py-20 border-y border-white/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
              <div className="flex flex-col items-center text-center">
                <Globe2 className="mb-4 text-gold" size={40} />
                <div className="text-3xl font-bold text-white">120+</div>
                <div className="text-sm uppercase tracking-widest text-zinc-500">Countries Reached</div>
              </div>
              <div className="flex flex-col items-center text-center">
                <Users2 className="mb-4 text-gold" size={40} />
                <div className="text-3xl font-bold text-white">50k+</div>
                <div className="text-sm uppercase tracking-widest text-zinc-500">Elite Scholars</div>
              </div>
              <div className="flex flex-col items-center text-center">
                <Trophy className="mb-4 text-gold" size={40} />
                <div className="text-3xl font-bold text-white">Premium</div>
                <div className="text-sm uppercase tracking-widest text-zinc-500">Certified Excellence</div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Courses */}
        <section className="bg-black py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-16 flex flex-col items-end justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-gold">Curated Excellence</h2>
                <h3 className="text-4xl font-bold text-white">Featured Premium Courses</h3>
              </div>
              <button className="text-sm font-bold text-zinc-400 hover:text-white transition-colors">
                VIEW ALL COURSES →
              </button>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featuredCourses.map((course, index) => (
                <CourseCard key={index} {...course} />
              ))}
            </div>
          </div>
        </section>

        <Classics />

        {/* CTA Section */}
        <section className="relative py-32 overflow-hidden">
          <div className="absolute inset-0 bg-premium-black" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />

          <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
            <h2 className="mb-8 text-4xl font-bold text-white md:text-5xl">
              Ready to elevate your <br />
              <span className="text-gold italic font-serif">intellectual horizon?</span>
            </h2>
            <p className="mb-12 text-zinc-400">
              Apply for membership today and join an international network of high-achievers.
            </p>
            <button className="rounded-full bg-gold px-12 py-4 text-lg font-bold text-white transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(197,160,89,0.4)]">
              Apply for Membership
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
