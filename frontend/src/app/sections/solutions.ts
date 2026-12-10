import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NEEDS, SUPPORT, SUPPORT_NOTE } from '../content';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-solutions',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <section class="on-white" id="solutions">
      <div class="wrap">
        <div class="sec-head" appReveal>
          <div class="eyebrow">Solutions</div>
          <h2>Start from the problem you want solved</h2>
          <p>You don't need to know the technical name for what you need. Tell us the challenge and we'll suggest a practical way to solve it.</p>
        </div>

        <div class="needs" appReveal>
          @for (need of needs; track need.problem) {
            <div class="need">
              <q>{{ need.problem }}</q>
              <div class="arrow" aria-hidden="true">→</div>
              <p>
                <strong>{{ need.solution }}</strong> {{ need.detail }}
              </p>
            </div>
          }
        </div>

        <div class="support" appReveal>
          <div>
            <h3>Supporting services that keep it all running</h3>
            <p class="intro">Everything around the build, so you have one point of contact from the first plan to daily use.</p>
          </div>
          <div>
            <ul class="check">
              @for (item of support; track item) {
                <li>{{ item }}</li>
              }
            </ul>
            <p class="small">{{ supportNote }}</p>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Solutions {
  protected readonly needs = NEEDS;
  protected readonly support = SUPPORT;
  protected readonly supportNote = SUPPORT_NOTE;
}
