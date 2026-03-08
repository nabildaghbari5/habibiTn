import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectedPrestatairesComponent } from './selected-prestataires.component';

describe('SelectedPrestatairesComponent', () => {
  let component: SelectedPrestatairesComponent;
  let fixture: ComponentFixture<SelectedPrestatairesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SelectedPrestatairesComponent]
    });
    fixture = TestBed.createComponent(SelectedPrestatairesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
