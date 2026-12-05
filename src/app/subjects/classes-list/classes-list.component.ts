import { Component, OnInit, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ClassService } from '../../services/class.service';
import { Class } from '../../models/class';

@Component({
  selector: 'app-classes-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './classes-list.component.html',
  styleUrl: './classes-list.component.css'
})
export class ClassesListComponent implements OnInit {
  private classService = inject(ClassService);

  classes: Class[] = [];
  search = '';
  loading = true;
  error = '';

  // form state
  showForm = false;
  editingCode: string | null = null;     
  form: Class = { code: '', name: '' };
  saving = false;
  formError = '';

  get isEdit() { return this.editingCode !== null; }

  get filtered() {
    const q = this.search.trim().toLowerCase();
    if (!q) return this.classes;
    return this.classes.filter(c =>
      c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q));
  }

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.error = '';
    this.classService.getAll().subscribe({
      next: (data) => {
        this.classes = [...data].sort((a, b) => a.code.localeCompare(b.code));
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load classes.';
        this.loading = false;
      }
    });
  }

  openAdd() {
    this.editingCode = null;
    this.form = { code: '', name: '' };
    this.formError = '';
    this.showForm = true;
  }

  openEdit(c: Class) {
    this.editingCode = c.code;
    this.form = { ...c };
    this.formError = '';
    this.showForm = true;
  }

  cancel() {
    this.showForm = false;
  }

  save() {
    this.saving = true;
    this.formError = '';

    const payload: Class = {
      code: this.form.code.trim(),
      name: this.form.name.trim()
    };

    const request$ = this.isEdit
      ? this.classService.update(this.editingCode!, payload)
      : this.classService.create(payload);

    request$.subscribe({
      next: () => {
        this.saving = false;
        this.showForm = false;
        this.load();
      },
      error: (err: HttpErrorResponse) => {
        this.saving = false;
        this.formError = this.messageFor(err);
      }
    });
  }

  private messageFor(err: HttpErrorResponse): string {
    if (err.status === 403) return 'You do not have permission to do this (admin only).';
    if (err.status === 409) return err.error?.message || 'That class code already exists.';
    return err.error?.message || 'Failed to save class. Check the details and try again.';
  }
}