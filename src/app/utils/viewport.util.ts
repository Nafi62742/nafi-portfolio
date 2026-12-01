/**
 * Intersection Observer utility for scroll-reveal animations.
 * Adds the 'revealed' class to elements with the 'reveal' class when they enter the viewport.
 */
export function initRevealObserver(): void {
  const observer: IntersectionObserver = new IntersectionObserver(
    (entries: Array<IntersectionObserverEntry>) => {
      entries.forEach((entry: IntersectionObserverEntry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el: Element) => observer.observe(el));
}

/**
 * Re-attaches the Intersection Observer for newly mounted elements within a container.
 * Call this after new components mount or after route changes.
 *
 * @param container - The parent HTMLElement to search for unobserved .reveal elements
 */
export function observeNewElements(container: HTMLElement): void {
  const observer: IntersectionObserver = new IntersectionObserver(
    (entries: Array<IntersectionObserverEntry>) => {
      entries.forEach((entry: IntersectionObserverEntry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  container.querySelectorAll('.reveal:not(.revealed)').forEach((el: Element) => observer.observe(el));
}

/**
 * Observes top-level `.portfolio-stage` sections so each section performs a smooth
 * architectural entrance transition and top divider sweep as the user scrolls through the page.
 */
export function initSectionStageObserver(): void {
  const stages: NodeListOf<Element> = document.querySelectorAll('.portfolio-stage');
  if (stages.length === 0) {
    return;
  }

  const reducedMotion: boolean = Boolean(
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  if (reducedMotion || typeof IntersectionObserver === 'undefined') {
    stages.forEach((stage: Element) => stage.classList.add('stage-entered', 'stage-active'));
    return;
  }

  const enterObserver: IntersectionObserver = new IntersectionObserver(
    (entries: Array<IntersectionObserverEntry>) => {
      entries.forEach((entry: IntersectionObserverEntry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('stage-entered');
          enterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -8% 0px' }
  );

  const activeObserver: IntersectionObserver = new IntersectionObserver(
    (entries: Array<IntersectionObserverEntry>) => {
      entries.forEach((entry: IntersectionObserverEntry) => {
        entry.target.classList.toggle('stage-active', entry.isIntersecting);
      });
    },
    { threshold: 0.25 }
  );

  stages.forEach((stage: Element) => {
    enterObserver.observe(stage);
    activeObserver.observe(stage);
  });
}

/**
 * Highlights the element closest to the viewport reading band within a NodeList
 * whenever at least one item is visible on screen.
 */
function highlightClosestInBand(
  elements: Array<HTMLElement>,
  bandRatio: number,
  focusClass: string,
  dimClass?: string
): void {
  if (elements.length === 0) {
    return;
  }

  const vh: number = window.innerHeight || 800;
  const targetY: number = vh * bandRatio;
  let closest: HTMLElement | null = null;
  let minDist: number = Infinity;

  for (const el of elements) {
    const rect: DOMRect = el.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > vh) {
      continue;
    }
    const centerY: number = rect.top + rect.height * 0.5;
    const dist: number = Math.abs(centerY - targetY);
    if (dist < minDist) {
      minDist = dist;
      closest = el;
    }
  }

  for (const el of elements) {
    const isFocused: boolean = el === closest;
    el.classList.toggle(focusClass, isFocused);
    if (dimClass) {
      el.classList.toggle(dimClass, closest !== null && !isFocused);
    }
  }
}

/**
 * Drives continuous scroll-following animations across:
 * - Technologies I Work With (.skill-row stack highlight)
 * - Research & Publications (.pub-card scroll-following spotlight)
 * - Professional Experience (.subrole-item & .bullet-item inner-card transitions)
 *
 * @returns Cleanup function to detach the scroll listener
 */
export function initScrollSpotlight(): () => void {
  const reducedMotion: boolean = Boolean(
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  if (reducedMotion || typeof window === 'undefined') {
    document.querySelectorAll('.experience-card .bullet-item').forEach((el: Element) => {
      el.classList.add('bullet-in');
    });
    return () => undefined;
  }

  let ticking: boolean = false;

  const update = (): void => {
    ticking = false;
    const vh: number = window.innerHeight || 800;

    const skillRows: Array<HTMLElement> = Array.from(document.querySelectorAll<HTMLElement>('.skills-ledger .skill-row'));
    highlightClosestInBand(skillRows, 0.48, 'scroll-focus', 'scroll-dim');

    const pubCards: Array<HTMLElement> = Array.from(document.querySelectorAll<HTMLElement>('.publications-ledger .pub-card'));
    highlightClosestInBand(pubCards, 0.48, 'scroll-focus', 'scroll-dim');

    const subroles: Array<HTMLElement> = Array.from(document.querySelectorAll<HTMLElement>('.experience-card .subrole-item'));
    highlightClosestInBand(subroles, 0.48, 'scroll-focus');

    const bullets: Array<HTMLElement> = Array.from(document.querySelectorAll<HTMLElement>('.experience-card .bullet-item'));
    for (const bullet of bullets) {
      const rect: DOMRect = bullet.getBoundingClientRect();
      if (rect.top < vh * 0.88) {
        bullet.classList.add('bullet-in');
      }
    }
    highlightClosestInBand(bullets, 0.5, 'bullet-active');
  };

  const onScroll = (): void => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  update();

  return () => {
    window.removeEventListener('scroll', onScroll);
  };
}
