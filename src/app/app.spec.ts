import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('Student management', () => {
  beforeEach(() => localStorage.clear());

  it('adds, rejects duplicates, edits, deletes and updates the page', async () => {
    const fixture = TestBed.createComponent(App);
    const service = fixture.componentInstance.service;
    const data = { fullName: 'Asha Rao', email: 'asha@example.com', course: 'Java', age: 20 };
    expect(service.save(data)).toBe(true);
    expect(service.save(data)).toBe(false);
    service.editing.set(service.students()[2]);
    expect(service.save({ ...data, age: 30 })).toBe(true);
    expect(service.students().length).toBe(3);
    expect(service.students()[2].age).toBe(30);
    service.query.set('asha');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('tbody tr').length).toBe(1);
    service.delete(service.students()[2]);
    await fixture.whenStable();
    expect(el.textContent).toContain('No students match');
  });
});
