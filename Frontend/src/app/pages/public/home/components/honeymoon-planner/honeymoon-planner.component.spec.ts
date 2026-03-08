import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HoneymoonPlannerComponent } from './honeymoon-planner.component';

describe('HoneymoonPlannerComponent', () => {
  let component: HoneymoonPlannerComponent;
  let fixture: ComponentFixture<HoneymoonPlannerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HoneymoonPlannerComponent]
    });
    fixture = TestBed.createComponent(HoneymoonPlannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
