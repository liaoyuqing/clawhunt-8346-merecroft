import Backbone from 'backbone';
import { CoursesView } from './views/courses-view';
import { HomeView } from './views/home-view';
import { TestView } from './views/test-view';
import { VisitView } from './views/visit-view';

export type RouteName = 'home' | 'courses' | 'test' | 'visit';

// Backbone strips one leading "#" or "/" from the hash before matching, so the
// patterns are written without the leading slash while the public URLs stay #/…
const ROUTES: Record<string, string> = {
  '': 'home',
  'courses': 'courses',
  'courses/': 'courses',
  'test': 'test',
  'test/': 'test',
  'visit': 'visit',
  'visit/': 'visit'
};

export const ROUTE_TITLES: Record<RouteName, string> = {
  home: 'Merecroft Language School · 成人英语小班与分级测试',
  courses: '课程 · Merecroft Language School',
  test: '分级测试 · Merecroft Language School',
  visit: '到访 · Merecroft Language School'
};

/** Backbone.Router that swaps one Backbone.View into #app per hash route. */
export class AppRouter extends Backbone.Router {
  declare routes: Record<string, string>;
  private currentView: Backbone.View | null = null;
  private hasRendered = false;

  home(): void {
    this.show('home', new HomeView());
  }

  courses(): void {
    this.show('courses', new CoursesView());
  }

  test(): void {
    this.show('test', new TestView());
  }

  visit(): void {
    this.show('visit', new VisitView());
  }

  private show(route: RouteName, view: Backbone.View): void {
    const app = document.getElementById('app');
    const main = document.getElementById('main');
    if (!app || !main) return;
    if (this.currentView) {
      this.currentView.remove();
    }
    view.render();
    app.replaceChildren(view.el);
    this.currentView = view;
    document.title = ROUTE_TITLES[route];
    main.dataset.route = route;
    document.querySelectorAll<HTMLAnchorElement>('.site-nav a').forEach((link) => {
      if (link.dataset.route === route) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
    if (this.hasRendered) {
      main.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
    this.hasRendered = true;
  }
}

Object.assign(AppRouter.prototype, { routes: ROUTES });
export { ROUTES };
