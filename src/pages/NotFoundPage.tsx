import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta(
    'Page Not Found | TT Events & Marketing',
    'The page you requested could not be found on TT Events & Marketing.'
  );

  return (
    <section className="min-h-[82vh] bg-[#3B071D] text-[#F7F1E8] flex items-center justify-center px-6 pt-28 pb-20 text-center">
      <div className="max-w-xl space-y-6 border border-[#C5A46D]/30 p-9 sm:p-14 bg-[#282126]/40">
        <p className="text-xs font-medium tracking-[0.28em] uppercase text-[#C5A46D]">
          404 · Page Not Found
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#F7F1E8] leading-tight">
          This Page Could Not Be Found.
        </h1>
        <p className="text-sm sm:text-base text-[#E7DCCB]/85 leading-relaxed">
          The page you are looking for may have moved or does not exist. Explore our
          celebrations or return to the homepage.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
          <Link
            to="/"
            className="w-full sm:w-auto px-8 py-3.5 bg-[#C5A46D] text-[#282126] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#D8BF91] transition-colors"
          >
            Return Home
          </Link>
          <Link
            to="/portfolio"
            className="w-full sm:w-auto px-8 py-3.5 border border-[#E7DCCB]/50 text-[#F7F1E8] text-xs font-medium tracking-[0.2em] uppercase hover:border-[#C5A46D] transition-colors"
          >
            Explore Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}

