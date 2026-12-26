import { Injectable, signal } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  readonly students = signal<Student[]>([]);
  readonly query = signal('');
  readonly editing = signal<Student | null>(null);
  readonly toast = signal<{ text: string; error: boolean } | null>(null);
  readonly activity = signal<string[]>([]);
  readonly loading = signal(false);

  private nextId = 1;
  private timer?: ReturnType<typeof setTimeout>;

  // A1 uses in-memory data. No backend connection required.
  loadStudents(): void {
    // Students are maintained in the service array.
  }

  save(data: Omit<Student, 'id' | 'createdAt'>): Observable<Student> {

    const existingId = this.editing()?.id;

    const student: Student = {
      ...data,
      id: existingId ?? this.nextId,
      fullName: data.fullName.trim(),
      email: data.email.trim().toLowerCase(),
      course: data.course.trim(),
      createdAt: this.editing()?.createdAt ?? new Date().toISOString()
    };

    // Prevent duplicate email addresses.
    const duplicate = this.students().some(
      s => s.email.toLowerCase() === student.email &&
           s.id !== existingId
    );

    if (duplicate) {
      this.notify('This email is already registered.', true);
      return throwError(() => new Error('Duplicate email'));
    }

    if (existingId === undefined) {

      this.nextId++;

      this.students.update(list => [...list, student]);

      this.notify(`${student.fullName} added successfully.`);

    } else {

      this.students.update(list =>
        list.map(s => s.id === existingId ? student : s)
      );

      this.editing.set(null);

      this.notify(`${student.fullName} updated successfully.`);
    }

    return of(student);
  }

  delete(student: Student): void {

    this.students.update(list =>
      list.filter(s => s.id !== student.id)
    );

    if (this.editing()?.id === student.id) {
      this.editing.set(null);
    }

    this.notify(`${student.fullName} deleted successfully.`);
  }

  private notify(text: string, error = false): void {

    this.toast.set({ text, error });

    this.activity.update(list =>
      [text, ...list].slice(0, 5)
    );

    if (this.timer) {
      clearTimeout(this.timer);
    }

    this.timer = setTimeout(() => {
      this.toast.set(null);
    }, 3000);
  }
}