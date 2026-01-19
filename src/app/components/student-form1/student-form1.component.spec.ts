import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentForm1Component } from './student-form1.component';

describe('StudentForm1Component', () => {
  let component: StudentForm1Component;
  let fixture: ComponentFixture<StudentForm1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StudentForm1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentForm1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
