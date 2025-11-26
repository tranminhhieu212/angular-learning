import { Component, OnInit, OnDestroy } from '@angular/core';
import { BehaviorSubject, Subject, Observable, interval, of, from, fromEvent } from 'rxjs';
import { map, filter, take, debounceTime, distinctUntilChanged, switchMap, catchError, takeUntil, delay, tap } from 'rxjs/operators';

@Component({
  selector: 'app-rxjs-demo',
  templateUrl: './rxjs-demo.component.html',
  styleUrls: ['./rxjs-demo.component.scss']
})
export class RxjsDemoComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  // Observable demos
  basicObservableOutput: string[] = [];
  intervalOutput: number[] = [];
  isIntervalRunning = false;

  // Operators demo
  numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  mapFilterOutput: number[] = [];

  // Subject demos
  subjectValue = '';
  subjectMessages: string[] = [];
  private messageSubject = new Subject<string>();

  // BehaviorSubject demos
  behaviorSubjectValue = 0;
  behaviorSubjectHistory: number[] = [];
  private counterSubject = new BehaviorSubject<number>(0);
  counter$ = this.counterSubject.asObservable();

  // Async pipe demo
  asyncData$: Observable<string[]>;
  isLoading = false;

  // Search demo with debounce
  searchTerm = '';
  searchResults: string[] = [];
  private searchSubject = new Subject<string>();

  private allItems = [
    'Angular', 'React', 'Vue', 'Svelte', 'Ember',
    'TypeScript', 'JavaScript', 'Python', 'Java', 'Go',
    'Node.js', 'Express', 'NestJS', 'Fastify', 'Koa'
  ];

  constructor() {
    this.asyncData$ = of(['Loading data...']).pipe(delay(0));
  }

  ngOnInit(): void {
    // Subscribe to message subject
    this.messageSubject.pipe(
      takeUntil(this.destroy$)
    ).subscribe(msg => {
      this.subjectMessages.push(msg);
    });

    // Subscribe to counter
    this.counterSubject.pipe(
      takeUntil(this.destroy$)
    ).subscribe(value => {
      this.behaviorSubjectHistory.push(value);
    });

    // Setup search with debounce
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(term => this.simulateSearch(term)),
      takeUntil(this.destroy$)
    ).subscribe(results => {
      this.searchResults = results;
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // Basic Observable demo
  runBasicObservable(): void {
    this.basicObservableOutput = [];
    const source$ = new Observable<string>(subscriber => {
      subscriber.next('First value');
      setTimeout(() => subscriber.next('Second value (after 500ms)'), 500);
      setTimeout(() => subscriber.next('Third value (after 1000ms)'), 1000);
      setTimeout(() => {
        subscriber.next('Final value (after 1500ms)');
        subscriber.complete();
      }, 1500);
    });

    source$.pipe(takeUntil(this.destroy$)).subscribe({
      next: value => this.basicObservableOutput.push(value),
      complete: () => this.basicObservableOutput.push('--- Observable completed ---')
    });
  }

  // Interval demo
  private intervalSubscription: any;
  startInterval(): void {
    if (this.isIntervalRunning) return;
    this.isIntervalRunning = true;
    this.intervalOutput = [];

    this.intervalSubscription = interval(1000).pipe(
      take(5),
      takeUntil(this.destroy$)
    ).subscribe({
      next: value => this.intervalOutput.push(value),
      complete: () => {
        this.isIntervalRunning = false;
        this.intervalOutput.push(-1); // marker for complete
      }
    });
  }

  stopInterval(): void {
    if (this.intervalSubscription) {
      this.intervalSubscription.unsubscribe();
      this.isIntervalRunning = false;
    }
  }

  // Map and Filter operators demo
  runMapFilter(): void {
    this.mapFilterOutput = [];
    from(this.numbers).pipe(
      filter(n => n % 2 === 0),
      map(n => n * n - 1),
      takeUntil(this.destroy$)
    ).subscribe(result => this.mapFilterOutput.push(result));
  }

  // Subject demo
  sendMessage(): void {
    if (this.subjectValue.trim()) {
      this.messageSubject.next(this.subjectValue);
      this.subjectValue = '';
    }
  }

  clearMessages(): void {
    this.subjectMessages = [];
  }

  // BehaviorSubject demo
  increment(): void {
    this.counterSubject.next(this.counterSubject.getValue() + 1);
  }

  decrement(): void {
    this.counterSubject.next(this.counterSubject.getValue() - 1);
  }

  resetCounter(): void {
    this.counterSubject.next(0);
    this.behaviorSubjectHistory = [0];
  }

  // Async pipe demo
  loadAsyncData(): void {
    this.isLoading = true;
    this.asyncData$ = of(['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5']).pipe(
      delay(2000),
      tap(() => this.isLoading = false)
    );
  }

  // Search with debounce
  onSearchChange(term: string): void {
    this.searchSubject.next(term);
  }

  private simulateSearch(term: string): Observable<string[]> {
    if (!term.trim()) {
      return of([]);
    }
    return of(this.allItems.filter(item =>
      item.toLowerCase().includes(term.toLowerCase())
    )).pipe(delay(200));
  }
}
