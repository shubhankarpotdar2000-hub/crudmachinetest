import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieForm1Component } from './movie-form1.component';

describe('MovieForm1Component', () => {
  let component: MovieForm1Component;
  let fixture: ComponentFixture<MovieForm1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovieForm1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovieForm1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
