import './styles/main.css';
import Backbone from 'backbone';
import { AppRouter } from './router';

const skipLink = document.getElementById('skip-link');
const main = document.getElementById('main');

skipLink?.addEventListener('click', (event) => {
  event.preventDefault();
  main?.focus();
});

new AppRouter();
Backbone.history.start();
