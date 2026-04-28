import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MariageParVilleComponent } from './mariage-par-ville.component';

describe('MariageParVilleComponent', () => {
  let component: MariageParVilleComponent;
  let fixture: ComponentFixture<MariageParVilleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MariageParVilleComponent]
    });
    fixture = TestBed.createComponent(MariageParVilleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
