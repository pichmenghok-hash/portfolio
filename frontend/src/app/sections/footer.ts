import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BRAND_LINE, NAV } from '../content';
import { Brand } from '../shared/brand';

@Component({
  selector: 'app-footer',
  imports: [Brand, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <footer>
      <div class="wrap">
        <div class="top">
          <div>
            <a appBrand routerLink="/"></a>
            <p class="tag">{{ brandLine }}</p>
          </div>
          <nav aria-label="Footer">
            @for (link of links; track link.path) {
              <a [routerLink]="link.path">{{ link.label }}</a>
            }
          </nav>
        </div>
        <div class="bottom">
          <span>© {{ year }} Menghok Digital · Phnom Penh, Cambodia</span>
          <button type="button" (click)="toTop()">Back to top ↑</button>
        </div>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly links = NAV.slice(1);
  protected readonly brandLine = BRAND_LINE.join(' ');
  protected readonly year = 2026;

  protected toTop(): void {
    window.scrollTo({ top: 0 });
  }
}
