import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  public appPages = [
    { title: 'Overview', url: '/home', icon: 'home' },
    { title: 'Performance', url: '/performance', icon: 'bar-chart' },
    { title: 'Content', url: '/content', icon: 'calendar-clear' },
    { title: 'Audience', url: '/audience', icon: 'people' },
    { title: 'Engagement', url: '/engagement', icon: 'chatbubbles' },
    { title: 'Reports', url: '/reports', icon: 'document-text' },
    { title: 'Goals', url: '/goals', icon: 'navigate-circle' },
    { title: 'Settings', url: '/settings', icon: 'settings' },
  ];
  constructor() {}
}
