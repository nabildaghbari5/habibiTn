import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImpressionsGraphComponent } from './impressions-graph.component';

describe('ImpressionsGraphComponent', () => {
  let component: ImpressionsGraphComponent;
  let fixture: ComponentFixture<ImpressionsGraphComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ImpressionsGraphComponent]
    });
    fixture = TestBed.createComponent(ImpressionsGraphComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
