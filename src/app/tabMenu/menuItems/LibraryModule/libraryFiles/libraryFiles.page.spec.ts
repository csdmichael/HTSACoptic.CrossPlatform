import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LibraryFilesPage } from './libraryFiles.page';

describe('LibraryFilesPage', () => {
  let component: LibraryFilesPage;
  let fixture: ComponentFixture<LibraryFilesPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [LibraryFilesPage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LibraryFilesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
