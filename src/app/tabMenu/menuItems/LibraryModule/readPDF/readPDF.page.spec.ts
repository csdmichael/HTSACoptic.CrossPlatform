import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReadPDFPage } from './readPDF.page';

describe('ReadPDFPage', () => {
  let component: ReadPDFPage;
  let fixture: ComponentFixture<ReadPDFPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ReadPDFPage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReadPDFPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
