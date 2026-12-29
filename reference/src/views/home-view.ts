import Backbone from 'backbone';
import { renderHome } from './templates';

export class HomeView extends Backbone.View {
  render(): this {
    this.el.innerHTML = renderHome();
    return this;
  }
}
