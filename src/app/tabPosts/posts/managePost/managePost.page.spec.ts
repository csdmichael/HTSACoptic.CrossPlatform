import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ManagePostPage } from './managePost.page';

describe('ManagePostPage', () => {
  let component: ManagePostPage;
  let fixture: ComponentFixture<ManagePostPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ManagePostPage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ManagePostPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
