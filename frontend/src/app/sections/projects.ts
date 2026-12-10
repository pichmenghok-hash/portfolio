import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project, PROJECTS } from '../content';
import { Reveal } from '../shared/reveal';

/** One featured project: an illustration on one side, the story on the other. */
@Component({
  selector: 'article[appProjectCard]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'project', '[class.flip]': 'flip()' },
  template: `
    <div class="visual">
      <figure>
        @switch (project().visual) {
          @case ('phone') {
            <div class="phone" aria-hidden="true">
              <div class="ph-top"><i></i><b></b><em></em></div>
              <div class="ph-tabs"><span class="on">All</span><span>Available</span><span>Pre-order</span></div>
              <div class="ph-grid">
                <div class="ph-item"><div class="pic"><span>Pre-order</span></div><u></u><u></u></div>
                <div class="ph-item"><div class="pic"></div><u></u><u></u></div>
                <div class="ph-item"><div class="pic"><span>Pre-order</span></div><u></u><u></u></div>
                <div class="ph-item"><div class="pic"></div><u></u><u></u></div>
              </div>
            </div>
          }
          @case ('dashboard') {
            <div class="dash" aria-hidden="true">
              <div class="dash-side"><b></b><i class="on"></i><i></i><i></i><i></i><i></i></div>
              <div class="dash-main">
                <div class="dash-tiles">
                  <div><small>Occupancy</small><strong>86%</strong></div>
                  <div><small>Checked in</small><strong>24</strong></div>
                  <div><small>Visitors</small><strong>7</strong></div>
                </div>
                <div class="dash-chart">
                  @for (height of chart; track $index) {
                    <i [style.height.%]="height"></i>
                  }
                </div>
                <div class="dash-rows">
                  <div><u></u><u></u><em></em></div>
                  <div><u></u><u></u><em></em></div>
                  <div><u></u><u></u><em></em></div>
                </div>
              </div>
            </div>
          }
        }
        <figcaption>{{ project().caption }}</figcaption>
      </figure>
    </div>
    <div>
      <span class="badge" [class.neutral]="!project().live">
        @if (project().live) {
          <i></i>
        }
        {{ project().status }}
      </span>
      <h3>{{ project().title }}</h3>
      <p class="desc">{{ project().description }}</p>
      <ul class="feats check">
        @for (feature of project().features; track feature) {
          <li>{{ feature }}</li>
        }
      </ul>
      @if (project().scope; as scope) {
        <p class="scope">{{ scope }}</p>
      }
      @if (project().link; as link) {
        <a class="btn btn-dark" [href]="link.href" target="_blank" rel="noopener">{{ link.label }} ↗</a>
      }
    </div>
  `,
})
export class ProjectCard {
  readonly project = input.required<Project>({ alias: 'appProjectCard' });
  readonly flip = input(false);
  protected readonly chart = [48, 62, 55, 78, 66, 90, 72, 84];
}

@Component({
  selector: 'app-projects',
  imports: [ProjectCard, Reveal, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <section id="projects">
      <div class="wrap">
        <div class="sec-head" appReveal>
          <div class="eyebrow">Projects</div>
          <h2>Real work for real businesses</h2>
          <p>A look at solutions we have built, and the business problems they solve.</p>
        </div>
        @for (project of projects(); track project.title; let odd = $odd) {
          <article [appProjectCard]="project" [flip]="odd" appReveal></article>
        }
        @if (featuredOnly()) {
          <p class="more-link"><a class="btn btn-dark" routerLink="/projects">See all projects →</a></p>
        }
      </div>
    </section>
  `,
})
export class Projects {
  /** On the home page: only the first project plus a link to the Projects page. */
  readonly featuredOnly = input(false, { transform: booleanAttribute });
  protected readonly projects = computed(() => (this.featuredOnly() ? PROJECTS.slice(0, 1) : PROJECTS));
}
