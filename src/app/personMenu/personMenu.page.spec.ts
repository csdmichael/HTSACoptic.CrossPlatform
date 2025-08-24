import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonMenuPage } from './personMenu.page';

describe('PersonMenuPage', () => {
  let component: PersonMenuPage;
  let fixture: ComponentFixture<PersonMenuPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PersonMenuPage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PersonMenuPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
