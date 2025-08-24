import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FavVersesComponent } from './fav-verses.component';

describe('FavVersesComponent', () => {
  let component: FavVersesComponent;
  let fixture: ComponentFixture<FavVersesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FavVersesComponent ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FavVersesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
