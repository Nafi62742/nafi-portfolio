import { Component, computed, DestroyRef, inject, Signal, signal } from '@angular/core';

import { ScrollService } from '@services/scroll.service';
import { TranslateService } from '@services/translate.service';
import { HeroSphereComponent } from '@shared-components/hero-sphere/hero-sphere.component';

/** One of the three outcome-focused pillars shown under the hero pitch. */
interface HeroPillar {
  index:    string;
  icon:     string;
  titleKey: string;
  descKey:  string;
  target:   string;
  tone:     'ship' | 'data' | 'research';
}

/** Delay before the first letter, so the entrance fade is mostly done (ms). */
const TYPING_START_DELAY: number = 500;

/** Time between letters of the name (ms). */
const NAME_LETTER_DELAY: number = 95;

/** Pause between finishing the name and starting the role (ms). */
const ROLE_START_DELAY: number = 350;

/** Time between letters of the role (ms). */
const ROLE_LETTER_DELAY: number = 45;

/**
 * Hero section component: name, headline, pitch, outcome pillars, CTAs,
 * social links and the interactive technology sphere.
 * The name and then the role are typed out once each time the hero loads.
 *
 * Content here deliberately does not repeat the About section
 * (no bio, stats, current role, location, availability or skill stacks).
 */
@Component({
    selector: 'app-hero',
    imports: [HeroSphereComponent],
    templateUrl: './hero.html',
    styleUrl: './hero.scss'
})
export class HeroComponent {
  public readonly t: TranslateService = inject(TranslateService);
  public readonly scroll: ScrollService = inject(ScrollService);

  private readonly destroyRef: DestroyRef = inject(DestroyRef);

  /** Full name shown in the heading. */
  public readonly name: string = this.t.t('hero.name');

  /** Full role line shown under the name. */
  public readonly role: string = this.t.t('hero.role');

  /** Number of letters typed so far, counted across the name and then the role. */
  private readonly typedCount = signal<number>(0);

  /** Number of name letters typed so far. */
  public readonly nameTyped: Signal<number> = computed(() => Math.min(this.typedCount(), this.name.length));

  /** Number of role letters typed so far. */
  public readonly roleTyped: Signal<number> = computed(() => Math.max(this.typedCount() - this.name.length, 0));

  /** Whether the caret has moved from the name to the role. */
  public readonly isRoleActive: Signal<boolean> = computed(() => this.roleTyped() > 0);

  /** Whether both lines are fully typed. */
  public readonly isTypingDone: Signal<boolean> = computed(() => this.typedCount() >= this.name.length + this.role.length);

  /** Pending timer for the next letter. */
  private typingTimer: ReturnType<typeof setTimeout> | null = null;

  /** Signal tracking whether the email address was recently copied to clipboard. */
  public readonly copied = signal<boolean>(false);

  /** Profile link for GitHub. */
  public readonly githubUrl: string = 'https://github.com/Nafi62742';

  /** Profile link for LinkedIn. */
  public readonly linkedinUrl: string = 'https://www.linkedin.com/in/nafi327444/';

  /** Direct WhatsApp chat link. */
  public readonly whatsappUrl: string = 'https://wa.me/8801760887297';

  /** Primary contact email address. */
  public readonly emailAddress: string = 'nafiahmed318@gmail.com';

  /** Downloadable résumé (same file the navbar links to). */
  public readonly resumeUrl: string = 'assets/PDF/Nafi_Ahmed_Resume.pdf';

  /** Three outcome-focused pillars that summarise the profile. */
  public readonly pillars: Array<HeroPillar> = [
    { index: '01', icon: 'fa-solid fa-mobile-screen-button', titleKey: 'hero.pillar_ship',     descKey: 'hero.pillar_ship_desc',     target: 'projects',     tone: 'ship' },
    { index: '02', icon: 'fa-solid fa-wave-square',          titleKey: 'hero.pillar_data',     descKey: 'hero.pillar_data_desc',     target: 'experience',   tone: 'data' },
    { index: '03', icon: 'fa-solid fa-flask',                titleKey: 'hero.pillar_research', descKey: 'hero.pillar_research_desc', target: 'publications', tone: 'research' }
  ];

  constructor() {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      this.typedCount.set(this.name.length + this.role.length);
      return;
    }

    this.scheduleNextLetter(TYPING_START_DELAY);
    this.destroyRef.onDestroy(() => {
      if (this.typingTimer !== null) clearTimeout(this.typingTimer);
    });
  }

  /**
   * Smoothly scrolls to a portfolio section.
   *
   * @param id - Section element ID
   */
  public goTo(id: string): void {
    this.scroll.scrollTo(id);
  }

  /**
   * Copies the given email to the clipboard and opens the mail client.
   *
   * @param email - The email address to copy and open
   * @param event - The originating DOM event (used to prevent default link behaviour)
   */
  public copyEmail(email: string, event: Event): void {
    event.preventDefault();
    navigator.clipboard.writeText(email).then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2500);
    }).catch(() => undefined);
    window.open('https://mail.google.com/mail/?view=cm&fs=1&to=' + email, '_blank');
  }

  /**
   * Types one letter after a delay, then queues the next until both lines are done.
   *
   * @param delay - Time to wait before the letter appears, in milliseconds
   */
  private scheduleNextLetter(delay: number): void {
    this.typingTimer = setTimeout(() => {
      this.typedCount.update((count: number) => count + 1);
      if (this.isTypingDone()) return;

      const typed: number = this.typedCount();
      if (typed < this.name.length) {
        this.scheduleNextLetter(NAME_LETTER_DELAY);
      } else {
        this.scheduleNextLetter(typed === this.name.length ? ROLE_START_DELAY : ROLE_LETTER_DELAY);
      }
    }, delay);
  }
}
