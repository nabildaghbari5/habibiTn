import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonMariageComponent } from './mon-mariage.component';

describe('MonMariageComponent', () => {
  let component: MonMariageComponent;
  let fixture: ComponentFixture<MonMariageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MonMariageComponent]
    });
    fixture = TestBed.createComponent(MonMariageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
