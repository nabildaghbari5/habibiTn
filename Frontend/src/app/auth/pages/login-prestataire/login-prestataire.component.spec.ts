import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginPrestataireComponent } from './login-prestataire.component';

describe('LoginPrestataireComponent', () => {
  let component: LoginPrestataireComponent;
  let fixture: ComponentFixture<LoginPrestataireComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LoginPrestataireComponent]
    });
    fixture = TestBed.createComponent(LoginPrestataireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
