import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VitrineSidebarComponent } from './vitrine-sidebar.component';

describe('VitrineSidebarComponent', () => {
  let component: VitrineSidebarComponent;
  let fixture: ComponentFixture<VitrineSidebarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VitrineSidebarComponent]
    });
    fixture = TestBed.createComponent(VitrineSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
