import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApplicationDemoComponent } from './application-demo.component';

describe('ApplicationDemoComponent', () => {
  let component: ApplicationDemoComponent;
  let fixture: ComponentFixture<ApplicationDemoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ApplicationDemoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApplicationDemoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
