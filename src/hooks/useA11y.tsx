import { useEffect, useCallback, useRef, KeyboardEvent, useState } from 'react';

export function useFocusTrap(enabled: boolean = true) {
  const elementRef = useRef<HTMLElement>(null);

  const handleFocus = useCallback(
    (event: KeyboardEvent) => {
      if (!enabled || !elementRef.current) return;

      const focusableElements = elementRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const firstFocusable = focusableElements[0] as HTMLElement;
      const lastFocusable = focusableElements[focusableElements.length - 1] as HTMLElement;

      if (event.key === 'Tab') {
        if (event.shiftKey) {
          if (document.activeElement === firstFocusable) {
            lastFocusable.focus();
            event.preventDefault();
          }
        } else {
          if (document.activeElement === lastFocusable) {
            firstFocusable.focus();
            event.preventDefault();
          }
        }
      }
    },
    [enabled]
  );

  useEffect(() => {
    const element = elementRef.current;
    if (!element || !enabled) return;

    element.addEventListener('keydown', handleFocus as any);
    return () => {
      element.removeEventListener('keydown', handleFocus as any);
    };
  }, [enabled, handleFocus]);

  return elementRef;
}

export function useAriaAnnouncer() {
  const [announcement, setAnnouncement] = useState('');
  const [ariaLive, setAriaLive] = useState<'off' | 'polite' | 'assertive'>('polite');

  const announce = useCallback((message: string, priority: 'polite' | 'assertive' = 'polite') => {
    setAriaLive(priority);
    setAnnouncement(message);
  }, []);

  const clearAnnouncement = useCallback(() => {
    setAnnouncement('');
  }, []);

  useEffect(() => {
    if (announcement) {
      const timer = setTimeout(clearAnnouncement, 3000);
      return () => clearTimeout(timer);
    }
  }, [announcement, clearAnnouncement]);

  const Announcer = () => (
    <div
      role="status"
      aria-live={ariaLive}
      aria-atomic="true"
      className="sr-only"
    >
      {announcement}
    </div>
  );

  return {
    announce,
    Announcer
  };
}

export function usePreferredColorScheme() {
  const [colorScheme, setColorScheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      setColorScheme(e.matches ? 'dark' : 'light');
    };

    setColorScheme(mediaQuery.matches ? 'dark' : 'light');
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return colorScheme;
}

export function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return prefersReducedMotion;
} 