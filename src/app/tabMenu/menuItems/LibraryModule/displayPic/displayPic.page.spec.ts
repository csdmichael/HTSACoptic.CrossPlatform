import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DisplayPicPage } from './displayPic.page';

describe('DisplayPicPage', () => {
  let component: DisplayPicPage;
  let fixture: ComponentFixture<DisplayPicPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [DisplayPicPage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DisplayPicPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
