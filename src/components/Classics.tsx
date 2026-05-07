import { BookOpen, GraduationCap, History } from "lucide-react";

export const Classics = () => {
  const classicThemes = [
    {
      icon: <History className="text-gold" size={32} />,
      title: "Ancient Wisdom",
      description: "Timeless philosophy and logic that shaped civilizations.",
    },
    {
      icon: <BookOpen className="text-gold" size={32} />,
      title: "Classic Literature",
      description: "Exploring the masterworks that define human expression.",
    },
    {
      icon: <GraduationCap className="text-gold" size={32} />,
      title: "First Principles",
      description: "Fundamental laws of science and reasoning from the greats.",
    },
  ];

  return (
    <section className="bg-ivory py-32 dark:bg-charcoal">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-20 text-center">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-gold">The Classics</h2>
          <p className="text-4xl font-serif italic text-charcoal dark:text-ivory">
            "Education is the kindling of a flame, not the filling of a vessel."
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {classicThemes.map((theme, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="mb-6 rounded-full bg-white p-6 shadow-sm dark:bg-black/20">
                {theme.icon}
              </div>
              <h3 className="mb-3 text-xl font-bold text-charcoal dark:text-white">
                {theme.title}
              </h3>
              <p className="max-w-xs text-zinc-600 dark:text-zinc-400">
                {theme.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
