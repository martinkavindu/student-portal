import { Component, OnInit, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { SubjectService } from '../../services/subject.service';
import { Subject } from '../../models/subject';

@Component({
  selector: 'app-subject-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './subject-list.component.html',
  styleUrl: './subject-list.component.css'
})
export class SubjectListComponent implements OnInit {
  private subjectService = inject(SubjectService);

  subjects: Subject[] = [];
  search = '';
  loading = true;
  error = '';

  // form state
  showForm = false;
  editingCode: string | null = null;      
  form: Subject = { code: '', name: '', period: null };
  saving = false;
  formError = '';

  get isEdit() { return this.editingCode !== null; }

 
  get filtered() {
    const q = this.search.trim().toLowerCase();
    if (!q) return this.subjects;
    return this.subjects.filter(s =>
      s.code.toLowerCase().includes(q) || s.name.toLowerCase().includes(q));
  }

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.error = '';
    this.subjectService.getAll().subscribe({
      next: (data) => {
        this.subjects = [...data].sort((a, b) => a.code.localeCompare(b.code));
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load subjects.';
        this.loading = false;
      }
    });
  }

  openAdd() {
    this.editingCode = null;
    this.form = { code: '', name: '', period: null };
    this.formError = '';
    this.showForm = true;
  }

  openEdit(subject: Subject) {
    this.editingCode = subject.code;
    this.form = { ...subject };            
    this.formError = '';
    this.showForm = true;
  }

  cancel() {
    this.showForm = false;
  }

  save() {
    this.saving = true;
    this.formError = '';

    const payload: Subject = {
      code: this.form.code.trim(),
      name: this.form.name.trim(),
      period: this.form.period
    };

    const request$ = this.isEdit
      ? this.subjectService.update(this.editingCode!, payload)
      : this.subjectService.create(payload);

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
    if (err.status === 409) return err.error?.message || 'That subject code already exists.';
    return err.error?.message || 'Failed to save subject. Check the details and try again.';
  }
}