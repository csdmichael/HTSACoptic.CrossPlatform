import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TabFriendsPage } from './tabFriends.page';

describe('TabFriendsPage', () => {
  let component: TabFriendsPage;
  let fixture: ComponentFixture<TabFriendsPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [TabFriendsPage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TabFriendsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
