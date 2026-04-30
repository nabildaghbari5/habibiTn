import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MariageLayoutComponent } from './mariage-layout.component';

describe('MariageLayoutComponent', () => {
  let component: MariageLayoutComponent;
  let fixture: ComponentFixture<MariageLayoutComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MariageLayoutComponent]
    });
    fixture = TestBed.createComponent(MariageLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
