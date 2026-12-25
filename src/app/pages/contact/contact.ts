import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { SupabaseService } from '@services/supabase.service';
import { TranslateService } from '@services/translate.service';

/** Shape of a single contact info row (email, phone, location). */
interface ContactInfoItem {
  icon:  string;
  label: string;
  value: string;
  href:  string | null;
}

/** Shape of a single social link icon. */
interface SocialItem {
  icon:  string;
  label: string;
  href:  string;
}

/** Response shape from the Web3Forms API. */
interface Web3FormsResponse {
  success: boolean;
}

/**
 * Contact section component with a working form submission and copy-to-clipboard email.
 */
@Component({
    selector: 'app-contact',
    imports: [CommonModule, FormsModule],
    templateUrl: './contact.html',
    styleUrl: './contact.scss'
})
export class ContactComponent {
  /** Bound to the name input field. */
  public name: string | null = null;

  /** Bound to the email input field. */
  public email: string | null = null;

  /** Bound to the message textarea. */
  public message: string | null = null;

  /** True while the form submission request is in flight. */
  public readonly sending = signal<boolean>(false);

  /** True for 5 seconds after a successful form submission. */
  public readonly success = signal<boolean>(false);

  /** True when the last submission failed on both Supabase and Web3Forms. */
  public readonly failed = signal<boolean>(false);

  /** True for 2.5 seconds after the email is copied to clipboard. */
  public readonly copied = signal<boolean>(false);

  /** Contact detail rows displayed alongside the form. */
  public readonly contactInfo: Array<ContactInfoItem> = [
    { icon: 'fa-solid fa-envelope',     label: 'Email',    value: 'nafiahmed318@gmail.com', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=nafiahmed318@gmail.com' },
    { icon: 'fa-brands fa-whatsapp',    label: 'WhatsApp', value: '01760887297',            href: 'https://wa.me/8801760887297' },
    { icon: 'fa-solid fa-phone',        label: 'Phone',    value: '+8801760887297',          href: 'tel:+8801760887297'            }
  ];

  /** Location row: the area at first, and the full address with its map once asked for. */
  public readonly area: string = 'Mirpur, Dhaka';
  public readonly fullAddress: string = '305-306, Pirerbag, Jhillpar, Mirpur, Dhaka';
  public readonly mapLink: string = 'https://maps.app.goo.gl/KC1GtxDkmbTHu4YZA';

  /** True while the full address is on screen. */
  public readonly addressShown = signal<boolean>(false);

  /** Social links shown below the contact details. */
  public readonly socials: Array<SocialItem> = [
    { icon: 'fa-brands fa-github',   label: 'GitHub',   href: 'https://github.com/Nafi62742'     },
    { icon: 'fa-brands fa-linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/nafi327444/' },
    { icon: 'fa-brands fa-whatsapp', label: 'WhatsApp', href: 'https://wa.me/8801760887297'     },
    { icon: 'fa-solid fa-envelope',  label: 'Email',    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=nafiahmed318@gmail.com'     }
  ];

  private readonly supabase = inject(SupabaseService);
  public readonly t = inject(TranslateService);

  /**
   * Copies the provided email address to the clipboard and opens the default mail client.
   *
   * @param email - The email address to copy
   * @param event - The originating DOM event (prevents default anchor behaviour)
   */
  public copyEmail(email: string, event: Event): void {
    event.preventDefault();
    navigator.clipboard.writeText(email).then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2500);
    }).catch((err: Error) => {
      console.error('Failed to copy text: ', err);
    });
    window.open('https://mail.google.com/mail/?view=cm&fs=1&to=' + email, '_blank');
  }

  /**
   * Submits the contact form to Supabase (when configured) and the Web3Forms API.
   * Validates that all fields are filled before sending.
   */
  public onSubmit(): void {
    if (!this.name || !this.email || !this.message) {
      return;
    }

    const senderName: string = this.name;
    const senderEmail: string = this.email;
    const senderMessage: string = this.message;

    this.sending.set(true);
    this.failed.set(false);

    const supabasePromise: Promise<boolean> = this.supabase.submitInquiry({
      name: senderName,
      email: senderEmail,
      topic: 'Portfolio Contact',
      message: senderMessage
    });

    const web3Promise: Promise<boolean> = fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        access_key: '88142f92-afd8-4eda-8575-a73ed77910be',
        name: senderName,
        email: senderEmail,
        message: senderMessage,
        subject: 'New Message from Portfolio Contact Form'
      })
    })
      .then((response: Response) => response.json())
      .then((data: Web3FormsResponse) => Boolean(data.success))
      .catch(() => false);

    Promise.all([supabasePromise, web3Promise])
      .then(([savedToSupabase, sentByWeb3]: [boolean, boolean]) => {
        this.sending.set(false);
        if (savedToSupabase || sentByWeb3) {
          this.success.set(true);
          this.name = null;
          this.email = null;
          this.message = null;
          setTimeout(() => this.success.set(false), 5000);
        } else {
          this.failed.set(true);
          console.error('Form submission failed. Check Supabase / Web3Forms configuration.');
        }
      })
      .catch((error: Error) => {
        this.sending.set(false);
        this.failed.set(true);
        console.error('Contact form error:', error);
      });
  }
}
