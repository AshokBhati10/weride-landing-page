import { useEffect } from 'react';
import { useMotionValue } from 'framer-motion';

export default function useScrollProgress() {
  const progress = useMotionValue(0);

  useEffect(() => {
    function update() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const percent = scrollable > 0 ? window.scrollY / scrollable * 100 : 0;
      progress.set(Math.min(100, Math.max(0, percent)));
    }

    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [progress]);

  return progress;
}
