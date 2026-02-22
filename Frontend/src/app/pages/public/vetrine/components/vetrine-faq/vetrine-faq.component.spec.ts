import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VetrineFaqComponent } from './vetrine-faq.component';

describe('VetrineFaqComponent', () => {
  let component: VetrineFaqComponent;
  let fixture: ComponentFixture<VetrineFaqComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VetrineFaqComponent]
    });
    fixture = TestBed.createComponent(VetrineFaqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
