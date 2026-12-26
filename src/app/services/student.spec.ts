import { TestBed } from '@angular/core/testing';
import { StudentService } from './student';

describe('StudentService', () => {
  it('should be created', () => {
    expect(TestBed.inject(StudentService)).toBeTruthy();
  });
});
