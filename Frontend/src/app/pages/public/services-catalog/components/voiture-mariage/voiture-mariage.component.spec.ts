import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VoitureMariageComponent } from './voiture-mariage.component';

describe('VoitureMariageComponent', () => {
  let component: VoitureMariageComponent;
  let fixture: ComponentFixture<VoitureMariageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VoitureMariageComponent]
    });
    fixture = TestBed.createComponent(VoitureMariageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
