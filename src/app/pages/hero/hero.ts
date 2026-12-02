
import { Component, inject, signal } from '@angular/core';

import { ScrollService } from '@services/scroll.service';
import { TranslateService } from '@services/translate.service';
import { HeroSphereComponent } from '@shared-components/hero-sphere/hero-sphere.component';

/**
 * Hero section component displaying name, animated roles, tagline and CTAs.
 */
@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [HeroSphereComponent],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class HeroComponent {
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

  /**
   * @param t - Translation service for i18n labels
   * @param scroll - Scroll service for CTA button navigation
   */
  public readonly t: TranslateService = inject(TranslateService);
  public readonly scroll: ScrollService = inject(ScrollService);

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
    });
    window.open('https://mail.google.com/mail/?view=cm&fs=1&to=' + email, '_blank');
  }

  /**
   * Scrolls the page to the projects section.
   */
  public scrollToProjects(): void {
    this.scroll.scrollTo('projects');
  }

  /**
   * Scrolls the page to the contact section.
   */
  public scrollToContact(): void {
    this.scroll.scrollTo('contact');
  }

  /**
   * Scrolls the page to the publications section.
   */
  public scrollToPublications(): void {
    this.scroll.scrollTo('publications');
  }
}
