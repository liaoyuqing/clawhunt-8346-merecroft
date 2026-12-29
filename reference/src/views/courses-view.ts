import Backbone from 'backbone';
import { renderCourses } from './templates';

export class CoursesView extends Backbone.View {
  render(): this {
    this.el.innerHTML = renderCourses();
    return this;
  }
}
