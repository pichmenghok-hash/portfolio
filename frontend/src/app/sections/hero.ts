import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BRAND_LINE, OUTCOMES } from '../content';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-hero',
  imports: [Icon, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <section class="hero on-dark" id="home">
      <div class="wrap">
        <div class="hero-grid">
          <div>
            <div class="eyebrow">Digital &amp; software solutions · Cambodia</div>
            <h1>Helping Your Business <em>Grow Through Technology.</em></h1>
            <p class="lede">
              From building your online presence to developing powerful software solutions, we help businesses work smarter and grow faster.
            </p>
            <div class="actions">
              <a class="btn btn-primary" routerLink="/services">Explore Services</a>
              <a class="btn btn-outline" routerLink="/projects">View Projects</a>
            </div>
          </div>
          <ul class="hero-panel" aria-label="What we help with">
            @for (item of outcomes; track item.title) {
              <li>
                <div class="ico"><app-icon [name]="item.icon" /></div>
                <div>
                  <strong>{{ item.title }}</strong>
                  <span>{{ item.text }}</span>
                </div>
              </li>
            }
          </ul>
        </div>
        <div class="brandline">
          <ul>
            @for (line of brandLine; track line; let i = $index) {
              <li><b>0{{ i + 1 }}</b>{{ line }}</li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
})
export class Hero {
  protected readonly outcomes = OUTCOMES;
  protected readonly brandLine = BRAND_LINE;
}
