import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';

/**
 * Fades an element in the first time it scrolls into view.
 * Runs in the browser only, so the prerendered page is fully visible without
 * JavaScript, and does nothing when the visitor prefers reduced motion.
 */
@Directive({ selector: '[appReveal]' })
export class Reveal {
  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!('IntersectionObserver' in window)) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      // Already on screen when the page opens: leave it alone, no flash.
      if (el.getBoundingClientRect().top < window.innerHeight) return;

      el.classList.add('reveal');
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            el.classList.add('in');
            observer.disconnect();
          }
        },
        { rootMargin: '0px 0px -6% 0px' },
      );
      observer.observe(el);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
