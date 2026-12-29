import Backbone from 'backbone';
import { renderVisit } from './templates';

export class VisitView extends Backbone.View {
  render(): this {
    this.el.innerHTML = renderVisit();
    return this;
  }
}
