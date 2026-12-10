import { ChangeDetectionStrategy, Component } from '@angular/core';

/** The Menghok Digital logo and name, used in the header and the footer. */
@Component({
  selector: 'a[appBrand]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'brand' },
  template: `
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#1fcf96" />
      <path d="M8.5 22.5v-13l7.5 8 7.5-8v13" fill="none" stroke="#0b1a2c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <span>Menghok <span>Digital</span></span>
  `,
})
export class Brand {}
