import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-routing-demo',
  templateUrl: './routing-demo.component.html',
  styleUrls: ['./routing-demo.component.scss']
})
export class RoutingDemoComponent implements OnInit {
  currentRoute = '';
  queryParams: { [key: string]: string } = {};
  navigationHistory: string[] = [];

  // For programmatic navigation demo
  selectedRoute = '';

  // Route info
  routeInfo = {
    path: '',
    url: '',
    fragment: ''
  };

  // Available routes for navigation
  availableRoutes = [
    { path: '/', label: 'Home', description: 'Landing page with navigation cards' },
    { path: '/reactive-forms', label: 'Reactive Forms', description: 'Form handling with validation' },
    { path: '/pipes', label: 'Pipes', description: 'Built-in and custom pipes' },
    { path: '/rxjs', label: 'RxJS', description: 'Observables and operators' },
    { path: '/routing', label: 'Routing (current)', description: 'This page - routing concepts' }
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Track current route
    this.updateRouteInfo();

    // Subscribe to route changes
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.navigationHistory.push(event.urlAfterRedirects);
      this.updateRouteInfo();
    });

    // Subscribe to query params
    this.route.queryParams.subscribe(params => {
      this.queryParams = { ...params };
    });

    // Add initial route to history
    this.navigationHistory.push(this.router.url);
  }

  private updateRouteInfo(): void {
    this.routeInfo = {
      path: this.route.snapshot.routeConfig?.path || '',
      url: this.router.url,
      fragment: this.route.snapshot.fragment || ''
    };
    this.currentRoute = this.router.url;
  }

  // Programmatic navigation
  navigateTo(path: string): void {
    this.router.navigate([path]);
  }

  // Navigate with query params
  navigateWithParams(): void {
    this.router.navigate(['/routing'], {
      queryParams: {
        demo: 'true',
        timestamp: Date.now()
      }
    });
  }

  // Navigate with fragment
  navigateWithFragment(fragment: string): void {
    this.router.navigate(['/routing'], { fragment });
  }

  // Clear query params
  clearQueryParams(): void {
    this.router.navigate(['/routing']);
  }

  // Go back in history
  goBack(): void {
    if (this.navigationHistory.length > 1) {
      this.navigationHistory.pop();
      const previousRoute = this.navigationHistory[this.navigationHistory.length - 1];
      this.router.navigateByUrl(previousRoute);
    }
  }

  clearHistory(): void {
    this.navigationHistory = [this.router.url];
  }
}
