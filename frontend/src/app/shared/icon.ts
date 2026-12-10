import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconName } from '../content';

/** One line-icon set, so every icon on the site has the same weight and style. */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      @switch (name()) {
        @case ('pin') {
          <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
          <circle cx="12" cy="9.5" r="2.5" />
        }
        @case ('browser') {
          <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
          <path d="M3 9h18M7 13.5h5M7 16h3" />
        }
        @case ('apps') {
          <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
          <path d="M14 17h6M17 14v6" />
        }
        @case ('telegram') {
          <path d="M21 4 3 11l6 2.2M21 4l-3.5 15L9 13.2M21 4 9 13.2m0 0v5.3l3.2-3.1" />
        }
        @case ('phone') {
          <path d="M5 4h4l1.5 4.5-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2L20 15v4a1.5 1.5 0 0 1-1.5 1.5C10.5 20.5 3.5 13.5 3.5 5.5A1.5 1.5 0 0 1 5 4z" />
        }
        @case ('mail') {
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="m4 7.5 8 6 8-6" />
        }
        @case ('linkedin') {
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
          <path d="M8 10.5V16M8 7.8v.1M12 16v-3.2a2 2 0 0 1 4 0V16M12 10.5V16" />
        }
      }
    </svg>
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
}
