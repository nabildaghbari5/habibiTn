import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VitrineContentComponent } from './vitrine-content.component';

describe('VitrineContentComponent', () => {
  let component: VitrineContentComponent;
  let fixture: ComponentFixture<VitrineContentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VitrineContentComponent]
    });
    fixture = TestBed.createComponent(VitrineContentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
