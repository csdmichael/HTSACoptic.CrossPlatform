import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BibleSettingsPage } from './bibleSettings.page';

describe('BibleSettingsPage', () => {
  let component: BibleSettingsPage;
  let fixture: ComponentFixture<BibleSettingsPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [BibleSettingsPage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BibleSettingsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
