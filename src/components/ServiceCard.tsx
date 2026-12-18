import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ServiceCardProps {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  isSampleImage?: boolean;
  items: string[];
}

export function ServiceCard({
  id,
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  isSampleImage = false,
  items,
}: ServiceCardProps) {
  return (
    <article className="group bg-[#F7F1E8] border border-[#C5A46D]/30 flex flex-col h-full transition-shadow duration-500 hover:shadow-[0_18px_45px_rgba(59,7,29,0.08)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#E7DCCB]">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3B071D]/35 via-transparent to-transparent opacity-70" />
        {isSampleImage && (
          <span className="absolute bottom-3 left-4 text-[10px] tracking-[0.2em] uppercase bg-[#3B071D]/80 text-[#E7DCCB] px-2.5 py-1">
            Sample Inspiration
          </span>
        )}
      </div>

      <div className="p-7 sm:p-8 flex flex-col flex-1">
        <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C5A46D] mb-2">
          {eyebrow}
        </p>
        <h3 className="font-serif text-2xl sm:text-[1.75rem] text-[#3B071D] mb-3">
          {title}
        </h3>
        <p className="text-sm text-[#5C5258] leading-relaxed mb-6">{description}</p>

        <ul className="space-y-2 border-t border-[#C5A46D]/20 pt-5 mb-7 flex-1">
          {items.map((item) => (
            <li
              key={item}
              className="text-sm text-[#282126]/85 flex items-start gap-2.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A46D] mt-2 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <Link
          to={`/services#${id}`}
          className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] uppercase text-[#3B071D] group-hover:text-[#64152F] transition-colors"
        >
          <span>Explore Service</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#C5A46D] transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
