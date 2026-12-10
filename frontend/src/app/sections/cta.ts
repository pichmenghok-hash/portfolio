import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from '../shared/reveal';

/** Closing band at the bottom of each page that leads to the Contact page. */
@Component({
  selector: 'app-cta',
  imports: [RouterLink, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <section class="cta" aria-labelledby="cta-title">
      <div class="wrap">
        <div class="cta-card" appReveal>
          <div>
            <h2 id="cta-title">Have an idea or a business challenge?</h2>
            <p>Let's talk about a solution. The first conversation is simply to understand what your business needs.</p>
          </div>
          <a class="btn btn-primary" routerLink="/contact">Let's Talk</a>
        </div>
      </div>
    </section>
  `,
})
export class Cta {}
