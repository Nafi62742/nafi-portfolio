import type { Mock } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactComponent } from '@pages/contact/contact';
import { SupabaseService } from '@services/supabase.service';

describe('ContactComponent', () => {
  let fixture: ComponentFixture<ContactComponent>;
  let component: ContactComponent;
  let submitInquiry: Mock;
  let fetchSpy: Mock;

  /**
   * Makes the Web3Forms request resolve with the given success flag.
   *
   * @param success - Value of `success` in the Web3Forms JSON response
   */
  function web3FormsReturns(success: boolean): void {
    fetchSpy.mockResolvedValue({ json: () => Promise.resolve({ success }) } as unknown as Response);
  }

  /** Fills every required field of the form. */
  function fillForm(): void {
    component.name = 'Test Sender';
    component.email = 'sender@example.com';
    component.message = 'Hello';
  }

  /**
   * Submits the form, lets the Supabase and Web3Forms promises settle, then
   * renders. Fake timers keep the 5-second banner timeout from firing.
   */
  async function submitAndSettle(): Promise<void> {
    component.onSubmit();
    await vi.advanceTimersByTimeAsync(0);
    fixture.detectChanges();
    // ngModel writes the new value to the input in a microtask.
    await vi.advanceTimersByTimeAsync(0);
  }

  beforeEach(async () => {
    submitInquiry = vi.fn();
    await TestBed.configureTestingModule({
      imports: [ContactComponent],
      providers: [{ provide: SupabaseService, useValue: { submitInquiry } }]
    }).compileComponents();

    fetchSpy = vi.spyOn(window, 'fetch') as unknown as Mock;
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
    // Fake timers only after setup: zoneless change detection schedules with real timers.
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('keeps the full address and its map off the page until asked', () => {
    const page: HTMLElement = fixture.nativeElement;
    const button: HTMLButtonElement | null = page.querySelector('button.channel-action');
    expect(page.innerHTML).toContain(component.area);
    expect(page.innerHTML).not.toContain(component.fullAddress);
    expect(page.innerHTML).not.toContain(component.mapLink);

    button?.click();
    fixture.detectChanges();
    expect(page.innerHTML).toContain(component.fullAddress);
    expect(page.innerHTML).toContain(component.mapLink);

    button?.click();
    fixture.detectChanges();
    expect(page.innerHTML).not.toContain(component.fullAddress);
  });

  it('does not send anything while a field is empty', () => {
    component.name = 'Only a name';

    component.onSubmit();

    expect(submitInquiry).not.toHaveBeenCalled();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('shows success, clears the inputs, and hides the banner after 5 s', async () => {
    submitInquiry.mockResolvedValue(false);
    web3FormsReturns(true);
    fillForm();

    await submitAndSettle();

    expect(component.success()).toBe(true);
    expect(component.failed()).toBe(false);
    expect(component.sending()).toBe(false);
    expect(component.name).toBeNull();
    const nameInput: HTMLInputElement = fixture.nativeElement.querySelector('#contact-name, input[name="name"]');
    expect(nameInput.value, 'the name field is cleared on screen').toBe('');

    await vi.advanceTimersByTimeAsync(5000);
    expect(component.success(), 'success banner hides after 5 s').toBe(false);
  });

  it('shows an error alert and keeps the text when both services fail', async () => {
    submitInquiry.mockResolvedValue(false);
    web3FormsReturns(false);
    fillForm();

    await submitAndSettle();

    expect(component.failed()).toBe(true);
    expect(component.success()).toBe(false);
    expect(component.message).toBe('Hello');
    const alert: HTMLElement | null = fixture.nativeElement.querySelector('.error-message[role="alert"]');
    expect(alert).not.toBeNull();
  });

  it('treats a network error from Web3Forms as a failure', async () => {
    submitInquiry.mockResolvedValue(false);
    fetchSpy.mockRejectedValue(new TypeError('Failed to fetch'));
    fillForm();

    await submitAndSettle();

    expect(component.failed()).toBe(true);
  });

  it('clears the previous error when the visitor tries again', async () => {
    submitInquiry.mockResolvedValue(false);
    web3FormsReturns(false);
    fillForm();
    await submitAndSettle();

    web3FormsReturns(true);
    component.onSubmit();

    expect(component.failed()).toBe(false);
    await vi.advanceTimersByTimeAsync(0);
  });
});
