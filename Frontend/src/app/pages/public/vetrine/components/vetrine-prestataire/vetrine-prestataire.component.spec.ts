import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VetrinePrestataireComponent } from './vetrine-prestataire.component';

describe('VetrinePrestataireComponent', () => {
  let component: VetrinePrestataireComponent;
  let fixture: ComponentFixture<VetrinePrestataireComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VetrinePrestataireComponent]
    });
    fixture = TestBed.createComponent(VetrinePrestataireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
