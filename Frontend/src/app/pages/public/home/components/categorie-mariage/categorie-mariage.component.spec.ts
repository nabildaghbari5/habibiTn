import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategorieMariageComponent } from './categorie-mariage.component';

describe('CategorieMariageComponent', () => {
  let component: CategorieMariageComponent;
  let fixture: ComponentFixture<CategorieMariageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CategorieMariageComponent]
    });
    fixture = TestBed.createComponent(CategorieMariageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
