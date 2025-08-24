import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SaintsListPage } from './saintsList.page';

describe('SaintsListPage', () => {
  let component: SaintsListPage;
  let fixture: ComponentFixture<SaintsListPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [SaintsListPage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SaintsListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
