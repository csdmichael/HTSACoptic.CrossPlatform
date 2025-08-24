import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BookChaptersPage } from './bookChapters.page';

describe('BookChaptersPage', () => {
  let component: BookChaptersPage;
  let fixture: ComponentFixture<BookChaptersPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [BookChaptersPage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BookChaptersPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
