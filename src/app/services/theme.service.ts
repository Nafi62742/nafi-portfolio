import { Injectable, signal } from '@angular/core';

/** Union type representing the supported themes. */
export type Theme = 'dark' | 'light';

/** Minimal type for the native View Transitions API. */
interface ViewTransitionHandle {
  ready: Promise<void>;
  finished: Promise<void>;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => ViewTransitionHandle;
};

/**
 * Service that manages the application's light/dark theme.
 * Persists the user's preference to localStorage and uses the native
 * View Transitions API for an Eclipse dual-direction ripple when supported.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly _theme = signal<Theme>('light');

  /**
   * Returns the current theme value.
   *
   * @returns The current active theme ('light' or 'dark')
   */
  get theme(): Theme { return this._theme(); }

  /**
   * Returns true when the current theme is dark.
   *
   * @returns True if the active theme is 'dark', false otherwise
   */
  get isDark(): boolean { return this._theme() === 'dark'; }

  /**
   * Toggles between light and dark themes with an Eclipse dual-direction ripple:
   * Light -> Dark expands outward from the toggle button;
   * Dark -> Light shrinks the dark layer back into the toggle button.
   *
   * @param event - Optional click event from the theme toggle button
   */
  public toggle(event?: MouseEvent): void {
    const switchingToDark: boolean = this._theme() === 'light';
    const next: Theme = switchingToDark ? 'dark' : 'light';
    const applyTheme = (): void => {
      this._theme.set(next);
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);
    };

    const doc: DocumentWithViewTransition = document as DocumentWithViewTransition;
    const prefersReduced: boolean =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!doc.startViewTransition || prefersReduced || typeof window === 'undefined') {
      applyTheme();
      return;
    }

    let x: number = window.innerWidth - 48;
    let y = 36;
    if (event) {
      const targetEl: HTMLElement | null = event.currentTarget as HTMLElement | null;
      if (targetEl && typeof targetEl.getBoundingClientRect === 'function') {
        const rect: DOMRect = targetEl.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      } else if (event.clientX || event.clientY) {
        x = event.clientX;
        y = event.clientY;
      }
    }

    const endRadius: number = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    if (!switchingToDark) {
      document.documentElement.classList.add('theme-transition-reverse');
    }

    const transition: ViewTransitionHandle = doc.startViewTransition(() => {
      applyTheme();
    });

    const clipFrames: Array<string> = [
      `circle(0px at ${x}px ${y}px)`,
      `circle(${endRadius}px at ${x}px ${y}px)`
    ];

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: switchingToDark ? clipFrames : [...clipFrames].reverse()
          },
          {
            duration: 820,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: switchingToDark
              ? '::view-transition-new(root)'
              : '::view-transition-old(root)'
          }
        );
      })
      .catch(() => {
        // Fallback already applied inside startViewTransition callback
      });

    transition.finished
      .then(() => {
        document.documentElement.classList.remove('theme-transition-reverse');
      })
      .catch(() => {
        document.documentElement.classList.remove('theme-transition-reverse');
      });
  }

  /**
   * Initialises the theme from localStorage or defaults to light mode.
   */
  public init(): void {
    const saved: Theme | null = localStorage.getItem('portfolio-theme') as Theme | null;
    const theme: Theme = saved ?? 'light';
    this._theme.set(theme);
    document.documentElement.setAttribute('data-theme', theme);
  }
}
