import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TabPostsPage } from './tabPosts.page';

describe('TabPostsPage', () => {
  let component: TabPostsPage;
  let fixture: ComponentFixture<TabPostsPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [TabPostsPage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TabPostsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
