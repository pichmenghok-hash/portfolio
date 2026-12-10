import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NAV } from '../content';
import { Brand } from '../shared/brand';

@Component({
  selector: 'app-header',
  imports: [Brand, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block', '(document:keydown.escape)': 'close()' },
  template: `
    <header class="site-header">
      <div class="wrap">
        <a appBrand routerLink="/" aria-label="Menghok Digital, home" (click)="close()"></a>
        <button class="menu-btn" type="button" [attr.aria-expanded]="open()" aria-controls="nav" (click)="open.set(!open())">
          {{ open() ? 'Close' : 'Menu' }}
        </button>
        <nav class="nav" id="nav" aria-label="Main" [class.open]="open()">
          @for (link of links; track link.path) {
            <a
              [routerLink]="link.path"
              routerLinkActive="active"
              ariaCurrentWhenActive="page"
              [routerLinkActiveOptions]="{ exact: link.path === '/' }"
              (click)="close()"
              >{{ link.label }}</a
            >
          }
          <a class="btn btn-primary" routerLink="/contact" (click)="close()">Let's Talk</a>
        </nav>
      </div>
    </header>
  `,
})
export class Header {
  protected readonly links = NAV;
  protected readonly open = signal(false);

  protected close(): void {
    this.open.set(false);
  }
}
