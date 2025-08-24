import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ChurchInfoPage } from './churchInfo.page';

describe('ChurchInfoPage', () => {
  let component: ChurchInfoPage;
  let fixture: ComponentFixture<ChurchInfoPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ChurchInfoPage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ChurchInfoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
