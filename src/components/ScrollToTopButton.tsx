import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

interface ScrollToTopButtonProps {
  liftForToast?: boolean;
}

export function ScrollToTopButton({ liftForToast = false }: ScrollToTopButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 280);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Yukarı çık"
      title="Yukarı çık"
      className={`fixed right-5 z-40 flex h-11 w-11 items-center justify-center rounded-2xl border border-teal-600/20 bg-[#0F766E] text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#115E59] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2 cursor-pointer ${
        liftForToast ? 'bottom-24' : 'bottom-5'
      } ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-3 opacity-0 pointer-events-none'
      }`}
    >
      <ArrowUp className="h-5 w-5" strokeWidth={2.5} />
    </button>
  );
}
