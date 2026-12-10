import { ChangeDetectionStrategy, Component } from '@angular/core';
import { REASONS } from '../content';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-why',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <section class="on-dark" aria-labelledby="why-title">
      <div class="wrap">
        <div class="why-grid">
          <div class="sec-head" appReveal>
            <div class="eyebrow">Why Menghok Digital</div>
            <h2 id="why-title">Practical help, from the first idea to daily use</h2>
            <p>A small, capable studio that builds what your business actually needs and stays with you after launch.</p>
          </div>
          <ol class="why-list" appReveal>
            @for (reason of reasons; track reason.title) {
              <li>
                <div>
                  <strong>{{ reason.title }}</strong>
                  <span>{{ reason.text }}</span>
                </div>
              </li>
            }
          </ol>
        </div>
      </div>
    </section>
  `,
})
export class Why {
  protected readonly reasons = REASONS;
}
