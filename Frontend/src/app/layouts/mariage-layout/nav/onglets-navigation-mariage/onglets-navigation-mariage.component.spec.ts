import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OngletsNavigationMariageComponent } from './onglets-navigation-mariage.component';

describe('OngletsNavigationMariageComponent', () => {
  let component: OngletsNavigationMariageComponent;
  let fixture: ComponentFixture<OngletsNavigationMariageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OngletsNavigationMariageComponent]
    });
    fixture = TestBed.createComponent(OngletsNavigationMariageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
