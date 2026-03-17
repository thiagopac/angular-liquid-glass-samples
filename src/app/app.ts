import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

const NAV_ITEMS = [
  { path: 'card', label: 'Card' },
  { path: 'button', label: 'Button' },
  { path: 'dropdown', label: 'Dropdown' },
  { path: 'accordion', label: 'Accordion' },
  { path: 'icons', label: 'Icons' },
  { path: 'nav', label: 'Nav' },
  { path: 'spinner', label: 'Spinner' },
  { path: 'toggle', label: 'Toggle' },
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly navItems = NAV_ITEMS;
}
