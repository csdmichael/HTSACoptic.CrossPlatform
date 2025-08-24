import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LibraryCategoriesPage } from './libraryCategories.page';

describe('LibraryCategoriesPage', () => {
  let component: LibraryCategoriesPage;
  let fixture: ComponentFixture<LibraryCategoriesPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [LibraryCategoriesPage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LibraryCategoriesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
