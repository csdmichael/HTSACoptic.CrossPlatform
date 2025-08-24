import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MemberRequestPage } from './member-request.page';

describe('MemberRequestPage', () => {
  let component: MemberRequestPage;
  let fixture: ComponentFixture<MemberRequestPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [MemberRequestPage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MemberRequestPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
