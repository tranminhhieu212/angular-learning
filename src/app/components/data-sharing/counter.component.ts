import { Component, Input, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <div class="counter">
      <h3>{{ title }}</h3>
      <input [(ngModel)]="inputValue" #input placeholder="Type something...">
      <div class="counter-controls">
        <button (click)="decrement()">-</button>
        <span class="count-display">{{ count }}</span>
        <button (click)="increment()">+</button>
      </div>
      <button class="reset-btn" (click)="reset()">Reset</button>
    </div>
  `,
  styles: [`
    .counter {
      border: 2px solid #1890ff;
      border-radius: 8px;
      padding: 20px;
      margin: 10px 0;
      background: #f0f8ff;
    }

    h3 {
      margin-top: 0;
      color: #1890ff;
    }

    input {
      width: 100%;
      padding: 8px;
      margin: 10px 0;
      border: 1px solid #d9d9d9;
      border-radius: 4px;
      font-size: 14px;
    }

    .counter-controls {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 20px;
      margin: 15px 0;
    }

    .counter-controls button {
      width: 40px;
      height: 40px;
      border: none;
      border-radius: 50%;
      background: #1890ff;
      color: white;
      font-size: 20px;
      cursor: pointer;
      transition: background 0.3s;
    }

    .counter-controls button:hover {
      background: #40a9ff;
    }

    .counter-controls button:active {
      background: #096dd9;
    }

    .count-display {
      font-size: 32px;
      font-weight: bold;
      color: #1890ff;
      min-width: 60px;
      text-align: center;
    }

    .reset-btn {
      width: 100%;
      padding: 10px;
      border: 1px solid #d9d9d9;
      border-radius: 4px;
      background: white;
      cursor: pointer;
      transition: all 0.3s;
    }

    .reset-btn:hover {
      border-color: #1890ff;
      color: #1890ff;
    }
  `]
})
export class CounterComponent {
  // @Input - Receive data from parent
  @Input() title = 'Counter';
  @Input() count = 0;
  @Input() step = 1;

  // @Output - Send events to parent
  @Output() countChange = new EventEmitter<number>();
  @Output() maxReached = new EventEmitter<void>();

  // Two-way binding - Internal state
  inputValue = '';

  // @ViewChild - Access input element
  @ViewChild('input') inputElement!: ElementRef<HTMLInputElement>;

  // Public methods (can be called via @ViewChild from parent)
  increment() {
    this.count += this.step;
    this.countChange.emit(this.count);

    if (this.count >= 10) {
      this.maxReached.emit();
    }
  }

  decrement() {
    this.count -= this.step;
    this.countChange.emit(this.count);
  }

  reset() {
    this.count = 0;
    this.countChange.emit(this.count);
    this.inputValue = '';
  }

  focusInput() {
    this.inputElement.nativeElement.focus();
  }

  getInputValue(): string {
    return this.inputValue;
  }
}
