import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';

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

/**
 * Hero section component: name, headline, pitch, outcome pillars, CTAs,
 * social links and the interactive technology sphere.
 *
 * Content here deliberately does not repeat the About section
 * (no bio, stats, current role, location, availability or skill stacks).
 */
@Component({
    selector: 'app-hero',
    imports: [HeroSphereComponent],
    templateUrl: './hero.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './hero.scss'
})
export class HeroComponent {
  public readonly t: TranslateService = inject(TranslateService);
  public readonly scroll: ScrollService = inject(ScrollService);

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
}
