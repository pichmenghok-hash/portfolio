import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Service, SERVICES } from '../content';
import { Icon } from '../shared/icon';
import { Reveal } from '../shared/reveal';

/** One service group: what it achieves for the business, then what is included. */
@Component({
  selector: 'article[appServiceCard]',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'service' },
  template: `
    <div class="ico"><app-icon [name]="service().icon" /></div>
    <h3>{{ service().title }}</h3>
    <p class="outcome">{{ service().outcome }}</p>
    @if (!compact()) {
      <ul>
        @for (item of service().items; track item) {
          <li>{{ item }}</li>
        }
      </ul>
      @if (service().note; as note) {
        <p class="note">{{ note }}</p>
      }
    }
  `,
})
export class ServiceCard {
  readonly service = input.required<Service>({ alias: 'appServiceCard' });
  /** Compact cards show only the title and outcome (used on the home page). */
  readonly compact = input(false);
}

@Component({
  selector: 'app-services',
  imports: [ServiceCard, Reveal, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <section id="services">
      <div class="wrap">
        <div class="sec-head" appReveal>
          <div class="eyebrow">Services</div>
          <h2>Three ways we help your business</h2>
          <p>
            Menghok Digital helps businesses build their online presence, create practical software solutions, and manage the technology that
            supports their growth.
          </p>
        </div>
        <div class="services">
          @for (service of services; track service.title) {
            <article [appServiceCard]="service" [compact]="compact()" appReveal></article>
          }
        </div>
        @if (compact()) {
          <p class="more-link"><a class="btn btn-dark" routerLink="/services">See all services →</a></p>
        }
      </div>
    </section>
  `,
})
export class Services {
  /** On the home page: short cards plus a link to the full Services page. */
  readonly compact = input(false, { transform: booleanAttribute });
  protected readonly services = SERVICES;
}
