import { ChangeDetectionStrategy, Component } from '@angular/core';
import { About } from './sections/about';
import { Contact } from './sections/contact';
import { Cta } from './sections/cta';
import { Hero } from './sections/hero';
import { Projects } from './sections/projects';
import { Services } from './sections/services';
import { Solutions } from './sections/solutions';
import { Why } from './sections/why';

/**
 * One component per navigation item. Each page is put together from the
 * section components in ./sections.
 */

@Component({
  selector: 'app-home-page',
  host: { class: 'block' },
  imports: [Hero, Services, Projects, Why, Cta],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero />
    <app-services compact />
    <app-why />
    <app-projects featuredOnly />
    <app-cta />
  `,
})
export class HomePage {}

@Component({
  selector: 'app-services-page',
  host: { class: 'block' },
  imports: [Services, Cta],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-services />
    <app-cta />
  `,
})
export class ServicesPage {}

@Component({
  selector: 'app-solutions-page',
  host: { class: 'block' },
  imports: [Solutions, Cta],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-solutions />
    <app-cta />
  `,
})
export class SolutionsPage {}

@Component({
  selector: 'app-projects-page',
  host: { class: 'block' },
  imports: [Projects, Cta],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-projects />
    <app-cta />
  `,
})
export class ProjectsPage {}

@Component({
  selector: 'app-about-page',
  host: { class: 'block' },
  imports: [About, Why, Cta],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-about />
    <app-why />
    <app-cta />
  `,
})
export class AboutPage {}

@Component({
  selector: 'app-contact-page',
  host: { class: 'block' },
  imports: [Contact],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<app-contact />`,
})
export class ContactPage {}
