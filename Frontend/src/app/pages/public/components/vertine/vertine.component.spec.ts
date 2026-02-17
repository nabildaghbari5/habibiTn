import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VertineComponent } from './vertine.component';

describe('VertineComponent', () => {
  let component: VertineComponent;
  let fixture: ComponentFixture<VertineComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VertineComponent]
    });
    fixture = TestBed.createComponent(VertineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
