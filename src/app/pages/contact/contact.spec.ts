import { ComponentFixture, TestBed, fakeAsync, flush, flushMicrotasks, tick } from '@angular/core/testing';

import { ContactComponent } from '@pages/contact/contact';
import { SupabaseService } from '@services/supabase.service';

describe('ContactComponent', () => {
  let fixture: ComponentFixture<ContactComponent>;
  let component: ContactComponent;
  let submitInquiry: jasmine.Spy;
  let fetchSpy: jasmine.Spy;

  /**
   * Makes the Web3Forms request resolve with the given success flag.
   *
   * @param success - Value of `success` in the Web3Forms JSON response
   */
  function web3FormsReturns(success: boolean): void {
    // A real Response parses its body outside the fakeAsync zone, so stub json() directly.
    fetchSpy.and.resolveTo({ json: () => Promise.resolve({ success }) } as unknown as Response);
  }

  /** Fills every required field of the form. */
  function fillForm(): void {
    component.name = 'Test Sender';
    component.email = 'sender@example.com';
    component.message = 'Hello';
  }

  beforeEach(async () => {
    submitInquiry = jasmine.createSpy('submitInquiry');
    await TestBed.configureTestingModule({
      imports: [ContactComponent],
      providers: [{ provide: SupabaseService, useValue: { submitInquiry } }]
    }).compileComponents();

    fetchSpy = spyOn(window, 'fetch');
    spyOn(console, 'error');
    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('does not send anything while a field is empty', () => {
    component.name = 'Only a name';

    component.onSubmit();

    expect(submitInquiry).not.toHaveBeenCalled();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('shows success and clears the form when one of the two services accepts it', fakeAsync(() => {
    submitInquiry.and.resolveTo(false);
    web3FormsReturns(true);
    fillForm();

    component.onSubmit();
    flushMicrotasks();

    expect(component.success()).toBeTrue();
    expect(component.failed()).toBeFalse();
    expect(component.name).toBeNull();
    expect(component.sending()).toBeFalse();

    tick(5000);
    expect(component.success()).withContext('success banner hides after 5 s').toBeFalse();
  }));

  it('shows an error and keeps the text when both services fail', fakeAsync(() => {
    submitInquiry.and.resolveTo(false);
    web3FormsReturns(false);
    fillForm();

    component.onSubmit();
    flush();
    fixture.detectChanges();

    expect(component.failed()).toBeTrue();
    expect(component.success()).toBeFalse();
    expect(component.message).toBe('Hello');
    const alert: HTMLElement | null = fixture.nativeElement.querySelector('.error-message[role="alert"]');
    expect(alert).not.toBeNull();
  }));

  it('treats a network error from Web3Forms as a failure', fakeAsync(() => {
    submitInquiry.and.resolveTo(false);
    fetchSpy.and.rejectWith(new TypeError('Failed to fetch'));
    fillForm();

    component.onSubmit();
    flush();

    expect(component.failed()).toBeTrue();
  }));

  it('clears the previous error when the visitor tries again', fakeAsync(() => {
    submitInquiry.and.resolveTo(false);
    web3FormsReturns(false);
    fillForm();
    component.onSubmit();
    flush();

    web3FormsReturns(true);
    component.onSubmit();

    expect(component.failed()).toBeFalse();
    flush();
  }));
});
