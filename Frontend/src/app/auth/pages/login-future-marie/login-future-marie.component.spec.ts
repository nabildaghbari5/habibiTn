import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginFutureMarieComponent } from './login-future-marie.component';

describe('LoginFutureMarieComponent', () => {
  let component: LoginFutureMarieComponent;
  let fixture: ComponentFixture<LoginFutureMarieComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LoginFutureMarieComponent]
    });
    fixture = TestBed.createComponent(LoginFutureMarieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
