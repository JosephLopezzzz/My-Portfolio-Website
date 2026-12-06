import { useRef } from 'react';
import { useTheme } from 'next-themes';
import { flushSync } from 'react-dom';
import { Spin } from '@/components/ui/spin';
import { usePortfolioSound } from '@/lib/portfolioSounds';

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const { playCue } = usePortfolioSound();
  const isDark = resolvedTheme === 'dark';
  const revealSequence = useRef(0);

  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const x = e.clientX;
    const y = e.clientY;

    const nextTheme = isDark ? 'light' : 'dark';
    playCue(nextTheme);

    if (!document.startViewTransition) {
      setTheme(nextTheme);
      return;
    }

    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    document.documentElement.style.setProperty('--x', `${x}px`);
    document.documentElement.style.setProperty('--y', `${y}px`);
    document.documentElement.style.setProperty('--r', `${maxRadius}px`);

    const root = document.documentElement;
    const reveal = ++revealSequence.current;
    root.setAttribute('data-theme-reveal', '');
    const transition = document.startViewTransition(() => {
      if (nextTheme === 'dark') {
        document.documentElement.classList.add('dark');
        document.documentElement.style.colorScheme = 'dark';
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.style.colorScheme = 'light';
      }
      flushSync(() => {
        setTheme(nextTheme);
      });
    });
    const clearReveal = () => {
      if (revealSequence.current === reveal) root.removeAttribute('data-theme-reveal');
    };
    void transition.finished.then(clearReveal, clearReveal);
  };

  return (
    <Spin
      id="theme-toggle-button"
      data-sound-hover
      className="relative flex items-center justify-center w-8 h-8 rounded-full hover:bg-secondary/50 transition-colors [&>svg]:w-6 [&>svg]:h-6 text-foreground"
      onClick={toggleTheme}
      duration={500}
    />
  );
};

export default ThemeToggle;
