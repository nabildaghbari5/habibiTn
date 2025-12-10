import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterFuturMarieComponent } from './register-futur-marie.component';

describe('RegisterFuturMarieComponent', () => {
  let component: RegisterFuturMarieComponent;
  let fixture: ComponentFixture<RegisterFuturMarieComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RegisterFuturMarieComponent]
    });
    fixture = TestBed.createComponent(RegisterFuturMarieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

