
import { AfterViewInit, Component, effect, ElementRef, inject, OnDestroy, QueryList, signal, ViewChild, ViewChildren } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';

import { ScrollService } from '@services/scroll.service';
import { ThemeService } from '@services/theme.service';
import { TranslateService } from '@services/translate.service';

/**
 * Navbar component with responsive mobile menu, active section tracking,
 * sliding active underline indicator, and scroll-based navigation.
 */
@Component({
    selector: 'app-navbar',
    imports: [],
    templateUrl: './navbar.html',
    styleUrl: './navbar.scss'
})
export class NavbarComponent implements AfterViewInit, OnDestroy {
  @ViewChild('navLinksList', { static: false })
  private readonly navLinksList?: ElementRef<HTMLUListElement>;

  @ViewChildren('navLinkBtn')
  private readonly navLinkBtns?: QueryList<ElementRef<HTMLButtonElement>>;

  /** Signal tracking whether the mobile menu is open. */
  public readonly menuOpen = signal<boolean>(false);

  /** Sliding underline indicator geometry for desktop nav links. */
  public readonly navSliderLeft = signal<number>(0);
  public readonly navSliderWidth = signal<number>(0);
  public readonly navSliderVisible = signal<boolean>(false);

  /**
   * Getter to check if the navbar should be in scrolled state (solid background).
   *
   * @returns True if the navbar should be in scrolled state, false otherwise.
   */
  public get isNavbarScrolled(): boolean {
    return this.scroll.isScrolled() || this.currentUrl() !== '/' || this.menuOpen();
  }

  /** Navigation link definitions with i18n key, section ID, and optional highlight badge. */
  public readonly navLinks: Array<{ key: string; id: string; highlight?: boolean; badge?: string }> = [
    { key: 'nav.about',        id: 'about' },
    { key: 'nav.experience',   id: 'experience' },
    { key: 'nav.projects',     id: 'projects' },
    { key: 'nav.publications', id: 'publications', highlight: true, badge: '3' },
    { key: 'nav.contact',      id: 'contact' }
  ];

  public readonly scroll = inject(ScrollService);
  public readonly theme = inject(ThemeService);
  public readonly t = inject(TranslateService);
  private readonly router = inject(Router);

  /** Current URL as a signal, so the OnPush view updates after a navigation. */
  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event: NavigationEnd) => event.urlAfterRedirects)
    ),
    { initialValue: this.router.url }
  );

  private readonly handleResize = (): void => {
    this.updateNavSlider();
  };

  constructor() {
    effect(() => {
      // Re-run whenever activeSection changes during scrolling
      this.scroll.activeSection();
      if (typeof window !== 'undefined') {
        requestAnimationFrame(() => this.updateNavSlider());
      }
    });
  }

  public ngAfterViewInit(): void {
    if (typeof window === 'undefined') {
      return;
    }
    requestAnimationFrame(() => this.updateNavSlider());
    window.addEventListener('resize', this.handleResize, { passive: true });
  }

  public ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', this.handleResize);
    }
  }

  private updateNavSlider(): void {
    const list: HTMLUListElement | undefined = this.navLinksList?.nativeElement;
    const btns: Array<ElementRef<HTMLButtonElement>> = this.navLinkBtns?.toArray() ?? [];
    if (!list || btns.length === 0 || (this.router.url !== '/' && this.router.url.length > 0)) {
      this.navSliderVisible.set(false);
      return;
    }

    const activeId: string = this.scroll.activeSection();
    const target: HTMLButtonElement | undefined = btns
      .map((ref: ElementRef<HTMLButtonElement>) => ref.nativeElement)
      .find((el: HTMLButtonElement) => el.dataset['navId'] === activeId);

    if (!target || target.offsetWidth === 0) {
      this.navSliderVisible.set(false);
      return;
    }

    const listRect: DOMRect = list.getBoundingClientRect();
    const btnRect: DOMRect = target.getBoundingClientRect();
    const inset = 10;

    this.navSliderLeft.set(btnRect.left - listRect.left + inset);
    this.navSliderWidth.set(Math.max(16, btnRect.width - inset * 2));
    this.navSliderVisible.set(true);
  }

  /**
   * Checks if a given nav link is currently active based on scroll tracking.
   *
   * @param id - The section identifier.
   * @returns True if the section is currently active, false otherwise.
   */
  public isLinkActive(id: string): boolean {
    if (this.router.url !== '/' && this.router.url.length > 0) {
      return false;
    }
    if (id === 'hero') {
      return this.scroll.activeSection() === 'hero';
    }
    return this.scroll.activeSection() === id;
  }

  /**
   * Navigates to a section. If not on the home page, navigates to home first then scrolls.
   *
   * @param id - The element ID of the section to scroll to.
   */
  public navigate(id: string): void {
    if (this.router.url !== '/' && this.router.url.length > 0) {
      this.router.navigate(['/']).then(() => {
        setTimeout(() => {
          this.scroll.scrollTo(id);
        }, 150);
      });
    } else {
      this.scroll.scrollTo(id);
    }
    this.menuOpen.set(false);
  }

  /**
   * Toggles the mobile menu open/closed state.
   */
  public toggleMenu(): void {
    this.menuOpen.update((v: boolean) => !v);
  }
}
