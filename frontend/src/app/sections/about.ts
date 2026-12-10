import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ABOUT } from '../content';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-about',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <section class="on-white" id="about">
      <div class="wrap">
        <div class="about">
          <div appReveal>
            <div class="eyebrow">About</div>
            <h2 class="h2">The person behind Menghok Digital</h2>
            <div class="who">
              <img [src]="about.photo" alt="Portrait of Menghok" width="68" height="68" loading="lazy" />
              <div>
                <strong>{{ about.name }}</strong>
                <span>{{ about.role }}</span>
              </div>
            </div>
          </div>
          <div class="copy" appReveal>
            <p>{{ about.lead }}</p>
            <p>{{ about.body }}</p>
            <div class="tech">
              <h3>What I build with</h3>
              <ul>
                @for (item of about.tech; track item) {
                  <li>{{ item }}</li>
                }
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class About {
  protected readonly about = ABOUT;
}
