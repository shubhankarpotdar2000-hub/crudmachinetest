import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieList1Component } from './movie-list1.component';

describe('MovieList1Component', () => {
  let component: MovieList1Component;
  let fixture: ComponentFixture<MovieList1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovieList1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovieList1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
