import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrincessCornerComponent } from './princess-corner.component';

describe('PrincessCornerComponent', () => {
  let component: PrincessCornerComponent;
  let fixture: ComponentFixture<PrincessCornerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PrincessCornerComponent]
    });
    fixture = TestBed.createComponent(PrincessCornerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
