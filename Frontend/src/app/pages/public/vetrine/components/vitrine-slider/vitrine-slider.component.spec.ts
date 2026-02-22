import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VitrineSliderComponent } from './vitrine-slider.component';

describe('VitrineSliderComponent', () => {
  let component: VitrineSliderComponent;
  let fixture: ComponentFixture<VitrineSliderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VitrineSliderComponent]
    });
    fixture = TestBed.createComponent(VitrineSliderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
