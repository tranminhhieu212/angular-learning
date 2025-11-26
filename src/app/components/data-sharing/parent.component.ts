import { Component, ViewChild } from '@angular/core';
import { CounterComponent } from './counter.component';

@Component({
  selector: 'app-parent',
  template: `
    <div class="parent-container">
      <h2>Component Communication Demo</h2>

      <div class="info-section">
        <h3>Concepts Demonstrated:</h3>
        <ul>
          <li><strong>@Input:</strong> Parent passes data to child (title, count, step)</li>
          <li><strong>@Output:</strong> Child emits events to parent (countChange, maxReached)</li>
          <li><strong>Two-way binding:</strong> Using [(count)] shorthand</li>
          <li><strong>@ViewChild:</strong> Parent accesses child methods and properties</li>
        </ul>
      </div>

      <!-- @Input & @Output -->
      <div class="demo-section">
        <h3>Counter 1 - Using @Input/@Output (step: 2)</h3>
        <app-counter
          #counter1
          [title]="'Counter 1'"
          [count]="parentCount"
          [step]="2"
          (countChange)="parentCount = $event"
          (maxReached)="onMaxReached()">
        </app-counter>
      </div>

      <!-- Two-way binding shorthand -->
      <div class="demo-section">
        <h3>Counter 2 - Using Two-way Binding [(count)] (step: 1)</h3>
        <app-counter
          #counter2
          [title]="'Counter 2'"
          [(count)]="parentCount">
        </app-counter>
      </div>

      <div class="parent-info">
        <p><strong>Parent Count:</strong> <span class="parent-count">{{ parentCount }}</span></p>
        <p class="note">Notice how both counters share the same count value!</p>
      </div>

      <!-- @ViewChild usage -->
      <div class="control-section">
        <h3>Parent Controls (@ViewChild)</h3>
        <div class="button-group">
          <button class="btn btn-primary" (click)="resetAllCounters()">
            Reset All Counters
          </button>
          <button class="btn btn-default" (click)="focusCounter1()">
            Focus Counter 1 Input
          </button>
          <button class="btn btn-default" (click)="getCounter1Input()">
            Get Counter 1 Input
          </button>
        </div>
      </div>

      <div class="explanation">
        <h3>How It Works:</h3>
        <div class="explanation-grid">
          <div class="explanation-card">
            <h4>@Input</h4>
            <p>Parent passes data to child components using property binding [property]</p>
            <code>[count]="parentCount"</code>
          </div>
          <div class="explanation-card">
            <h4>@Output</h4>
            <p>Child emits events to notify parent of changes</p>
            <code>(countChange)="parentCount = $event"</code>
          </div>
          <div class="explanation-card">
            <h4>Two-way Binding</h4>
            <p>Combines @Input and @Output using [()] syntax</p>
            <code>[(count)]="parentCount"</code>
          </div>
          <div class="explanation-card">
            <h4>@ViewChild</h4>
            <p>Parent can directly access child methods and properties</p>
            <code>this.counter1.reset()</code>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .parent-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    h2 {
      color: #262626;
      margin-bottom: 20px;
      text-align: center;
    }

    h3 {
      color: #595959;
      margin-top: 20px;
    }

    .info-section {
      background: #e6f7ff;
      padding: 20px;
      border-radius: 8px;
      border-left: 4px solid #1890ff;
      margin-bottom: 30px;
    }

    .info-section ul {
      margin: 10px 0;
      padding-left: 20px;
    }

    .info-section li {
      margin: 8px 0;
      line-height: 1.6;
    }

    .demo-section {
      margin: 20px 0;
    }

    .parent-info {
      background: #fff7e6;
      padding: 20px;
      border-radius: 8px;
      border-left: 4px solid #faad14;
      margin: 20px 0;
      text-align: center;
    }

    .parent-count {
      font-size: 28px;
      font-weight: bold;
      color: #fa8c16;
    }

    .note {
      color: #8c8c8c;
      font-style: italic;
      margin-top: 10px;
    }

    .control-section {
      background: #f6ffed;
      padding: 20px;
      border-radius: 8px;
      border-left: 4px solid #52c41a;
      margin: 30px 0;
    }

    .button-group {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      justify-content: center;
      margin-top: 15px;
    }

    .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.3s;
    }

    .btn-primary {
      background: #1890ff;
      color: white;
    }

    .btn-primary:hover {
      background: #40a9ff;
    }

    .btn-default {
      background: white;
      color: #595959;
      border: 1px solid #d9d9d9;
    }

    .btn-default:hover {
      border-color: #1890ff;
      color: #1890ff;
    }

    .explanation {
      margin-top: 40px;
      padding: 20px;
      background: #fafafa;
      border-radius: 8px;
    }

    .explanation-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-top: 20px;
    }

    .explanation-card {
      background: white;
      padding: 15px;
      border-radius: 6px;
      border: 1px solid #d9d9d9;
      transition: all 0.3s;
    }

    .explanation-card:hover {
      border-color: #1890ff;
      box-shadow: 0 2px 8px rgba(24, 144, 255, 0.1);
    }

    .explanation-card h4 {
      color: #1890ff;
      margin-top: 0;
      margin-bottom: 10px;
    }

    .explanation-card p {
      font-size: 14px;
      color: #595959;
      margin: 10px 0;
      line-height: 1.6;
    }

    .explanation-card code {
      display: block;
      background: #f5f5f5;
      padding: 8px;
      border-radius: 4px;
      font-family: 'Courier New', monospace;
      font-size: 12px;
      color: #d4380d;
      margin-top: 10px;
    }

    @media (max-width: 768px) {
      .button-group {
        flex-direction: column;
      }

      .explanation-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ParentComponent {
  parentCount = 0;

  // @ViewChild - Access child components
  @ViewChild('counter1') counter1!: CounterComponent;
  @ViewChild('counter2') counter2!: CounterComponent;

  // @Output handler
  onMaxReached() {
    alert('Counter reached maximum (10)! 🎉');
  }

  // @ViewChild usage - Calling child methods
  resetAllCounters() {
    this.counter1.reset();
    this.counter2.reset();
    console.log('All counters have been reset');
  }

  focusCounter1() {
    this.counter1.focusInput(); // ung dung cua viewchild
    console.log('Counter 1 input focused');
  }

  getCounter1Input() {
    const value = this.counter1.getInputValue();
    alert(`Counter 1 input value: "${value}"`);
    console.log('Counter 1 input:', value);
  }
}
