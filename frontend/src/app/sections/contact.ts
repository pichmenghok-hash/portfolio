import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { environment } from '../../environments/environment';
import { Channel, CHANNELS, ENQUIRY_TOPICS } from '../content';
import { Icon } from '../shared/icon';
import { Reveal } from '../shared/reveal';

type Status = 'idle' | 'sending' | 'sent' | 'limited' | 'failed';

/** The direct contact links (Telegram, phone, email, LinkedIn). */
@Component({
  selector: 'div[appChannels]',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'channels' },
  template: `
    @for (channel of channels(); track channel.href; let first = $first) {
      <a [class.main]="first" [href]="channel.href" [attr.target]="channel.external ? '_blank' : null" [attr.rel]="channel.external ? 'noopener' : null">
        <app-icon [name]="channel.icon" />
        <span>
          <small>{{ channel.label }}</small>
          <strong>{{ channel.value }}</strong>
        </span>
      </a>
    }
  `,
})
export class Channels {
  readonly channels = input.required<Channel[]>({ alias: 'appChannels' });
}

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, Channels, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <section class="contact" id="contact">
      <div class="wrap">
        <div class="contact-card" [class.with-form]="formEnabled" appReveal>
          <div>
            <div class="eyebrow">Contact</div>
            <h2>Have an idea or a business challenge? Let's talk about a solution.</h2>
            <p>
              Send a message about what your business needs. The first conversation is simply to understand the problem and suggest a sensible next
              step.
            </p>
            @if (formEnabled) {
              <div [appChannels]="channels"></div>
            }
          </div>

          @if (!formEnabled) {
            <div [appChannels]="channels"></div>
          } @else if (status() === 'sent') {
            <div class="form" role="status">
              <div class="done">
                <strong>Thank you, your message was sent.</strong>
                <p>I'll reply using the contact details you gave.</p>
                <button type="button" (click)="status.set('idle')">Send another message</button>
              </div>
            </div>
          } @else {
            <form class="form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
              <h3>Send a message</h3>

              <div class="field">
                <label for="c-name">Your name</label>
                <input
                  id="c-name"
                  type="text"
                  formControlName="name"
                  autocomplete="name"
                  maxlength="100"
                  [class.invalid]="shows('name')"
                  [attr.aria-invalid]="shows('name')"
                  [attr.aria-describedby]="shows('name') ? 'c-name-err' : null"
                />
                @if (shows('name')) {
                  <p class="err" id="c-name-err">Please enter your name.</p>
                }
              </div>

              <div class="field">
                <label for="c-contact">How can I reach you? <span>Phone, Telegram or email</span></label>
                <input
                  id="c-contact"
                  type="text"
                  formControlName="contact"
                  maxlength="120"
                  [class.invalid]="shows('contact')"
                  [attr.aria-invalid]="shows('contact')"
                  [attr.aria-describedby]="shows('contact') ? 'c-contact-err' : null"
                />
                @if (shows('contact')) {
                  <p class="err" id="c-contact-err">Please enter a phone number, Telegram username or email.</p>
                }
              </div>

              <div class="field">
                <label for="c-service">What do you need? <span>Optional</span></label>
                <select id="c-service" formControlName="service">
                  <option value="">Choose one</option>
                  @for (topic of topics; track topic) {
                    <option [value]="topic">{{ topic }}</option>
                  }
                </select>
              </div>

              <div class="field">
                <label for="c-message">Your message</label>
                <textarea
                  id="c-message"
                  formControlName="message"
                  maxlength="2000"
                  placeholder="Tell me about your business and what you want to solve."
                  [class.invalid]="shows('message')"
                  [attr.aria-invalid]="shows('message')"
                  [attr.aria-describedby]="shows('message') ? 'c-message-err' : null"
                ></textarea>
                @if (shows('message')) {
                  <p class="err" id="c-message-err">Please write at least 10 characters.</p>
                }
              </div>

              <!-- Hidden from people; only bots fill it in. -->
              <div class="hp" aria-hidden="true">
                <label for="c-website">Website</label>
                <input id="c-website" type="text" formControlName="website" tabindex="-1" autocomplete="off" />
              </div>

              <button class="btn btn-primary" type="submit" [disabled]="status() === 'sending'">
                {{ status() === 'sending' ? 'Sending…' : 'Send message' }}
              </button>

              <div aria-live="polite">
                @if (status() === 'limited') {
                  <p class="status bad">
                    Too many messages were sent from your connection. Please wait a few minutes, or message me on
                    <a [href]="telegram" target="_blank" rel="noopener">Telegram</a>.
                  </p>
                }
                @if (status() === 'failed') {
                  <p class="status bad">
                    The message could not be sent. Please try again, or message me on
                    <a [href]="telegram" target="_blank" rel="noopener">Telegram</a>.
                  </p>
                }
              </div>
            </form>
          }
        </div>
      </div>
    </section>
  `,
})
export class Contact {
  private readonly http = inject(HttpClient);

  /** The form only appears once the API address is set in the environment file. */
  protected readonly formEnabled = environment.apiUrl.length > 0;
  protected readonly channels = CHANNELS;
  protected readonly topics = ENQUIRY_TOPICS;
  protected readonly telegram = CHANNELS[0].href;
  protected readonly status = signal<Status>('idle');

  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(100)]],
    contact: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(120)]],
    service: [''],
    // At least 10 characters once the spaces at each end are removed, matching the API.
    message: ['', [Validators.required, Validators.pattern(/^\s*\S[\s\S]{8,}\S\s*$/), Validators.maxLength(2000)]],
    website: [''],
  });

  protected shows(field: 'name' | 'contact' | 'message'): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  protected submit(): void {
    if (this.status() === 'sending') return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.status.set('sending');
    this.http.post(`${environment.apiUrl}/api/contact`, this.form.getRawValue()).subscribe({
      next: () => {
        this.form.reset();
        this.status.set('sent');
      },
      error: (error: HttpErrorResponse) => this.status.set(error.status === 429 ? 'limited' : 'failed'),
    });
  }
}
