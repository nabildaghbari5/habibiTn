import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhotosVideosComponent } from './photos-videos.component';

describe('PhotosVideosComponent', () => {
  let component: PhotosVideosComponent;
  let fixture: ComponentFixture<PhotosVideosComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PhotosVideosComponent]
    });
    fixture = TestBed.createComponent(PhotosVideosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
