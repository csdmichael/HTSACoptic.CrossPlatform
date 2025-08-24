import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AppUpgradePage } from './appUpgrade.page';

describe('AppUpgradePage', () => {
  let component: AppUpgradePage;
  let fixture: ComponentFixture<AppUpgradePage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [AppUpgradePage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AppUpgradePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
