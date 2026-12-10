import { Routes } from '@angular/router';
import { AboutPage, ContactPage, HomePage, ProjectsPage, ServicesPage, SolutionsPage } from './pages';

/** `title` is the browser tab title; `description` is used for search engines and link previews. */
export const routes: Routes = [
  {
    path: '',
    component: HomePage,
    title: 'Menghok Digital — Websites, Online Presence & Business Software in Cambodia',
    data: {
      description:
        'Menghok Digital helps small and medium-sized businesses in Cambodia build their online presence, create practical software, and manage the technology that supports their growth.',
    },
  },
  {
    path: 'services',
    component: ServicesPage,
    title: 'Services — Menghok Digital',
    data: {
      description:
        'Digital presence setup, websites and online stores, and custom business software for businesses in Cambodia.',
    },
  },
  {
    path: 'solutions',
    component: SolutionsPage,
    title: 'Solutions — Menghok Digital',
    data: {
      description:
        'Start from the problem: being found online, showing products, replacing spreadsheets, or keeping a website running. Plus hosting, domains, maintenance and support.',
    },
  },
  {
    path: 'projects',
    component: ProjectsPage,
    title: 'Projects — Menghok Digital',
    data: {
      description:
        'Real work for real businesses, including a live product catalog used by a clothing shop and a worker camp management system.',
    },
  },
  {
    path: 'about',
    component: AboutPage,
    title: 'About — Menghok Digital',
    data: {
      description:
        'Menghok is a software developer in Phnom Penh building practical digital and software solutions for businesses.',
    },
  },
  {
    path: 'contact',
    component: ContactPage,
    title: 'Contact — Menghok Digital',
    data: {
      description: 'Have an idea or a business challenge? Contact Menghok Digital by Telegram, phone or email.',
    },
  },
  { path: '**', redirectTo: '' },
];
