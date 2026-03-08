import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IdeasTipsComponent } from './ideas-tips.component';

describe('IdeasTipsComponent', () => {
  let component: IdeasTipsComponent;
  let fixture: ComponentFixture<IdeasTipsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [IdeasTipsComponent]
    });
    fixture = TestBed.createComponent(IdeasTipsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
