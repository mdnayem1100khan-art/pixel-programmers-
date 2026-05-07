import Image from "next/image";
import { Star } from "lucide-react";

interface CourseCardProps {
  title: string;
  instructor: string;
  category: string;
  rating: number;
  image: string;
}

export const CourseCard = ({ title, instructor, category, rating, image }: CourseCardProps) => {
  return (
    <div className="group overflow-hidden rounded-xl bg-charcoal border border-white/5 transition-all hover:border-gold/30">
      <div className="relative h-64 w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/40 transition-opacity group-hover:bg-black/20" />
        {/* Placeholder for actual image */}
        <div className="h-full w-full bg-zinc-800" />
        <div className="absolute top-4 left-4">
          <span className="rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-gold backdrop-blur-md">
            {category}
          </span>
        </div>
      </div>
      <div className="p-6">
        <div className="mb-2 flex items-center gap-1 text-gold">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} fill={i < Math.floor(rating) ? "currentColor" : "none"} />
          ))}
          <span className="ml-2 text-xs text-zinc-400">{rating.toFixed(1)}</span>
        </div>
        <h3 className="mb-1 text-xl font-bold text-white group-hover:text-gold transition-colors line-clamp-1">
          {title}
        </h3>
        <p className="text-sm text-zinc-400">By {instructor}</p>
        <div className="mt-6 flex items-center justify-between">
          <span className="text-sm font-medium text-zinc-500 uppercase tracking-wider">Premium Access</span>
          <button className="text-sm font-bold text-white hover:text-gold transition-colors">
            Learn More →
          </button>
        </div>
      </div>
    </div>
  );
};
