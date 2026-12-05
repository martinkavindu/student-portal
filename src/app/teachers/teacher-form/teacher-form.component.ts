import { Component, OnInit, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatChipInputEvent, MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TeacherService } from '../../services/teacher.service';
import { Teacher, TeacherRequest } from '../../models/teacher';

@Component({
  selector: 'app-teacher-form',
  standalone: true,
  imports: [
    ReactiveFormsModule, RouterLink, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatChipsModule, MatButtonModule, MatIconModule
  ],
  templateUrl: './teacher-form.component.html',
  styleUrl: './teacher-form.component.css'
})
export class TeacherFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private teacherService = inject(TeacherService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private snack = inject(MatSnackBar);

  teacherId: number | null = null;
  loading = false;
  saving = false;
  error = '';

  get isEdit() { return this.teacherId !== null; }

  // match these to your Java enums exactly
  genders = ['MALE', 'FEMALE'];
  employmentTypes = ['TSC', 'BOM', 'CONTRACT', 'INTERN'];
  statuses = ['ACTIVE', 'ON_LEAVE', 'TRANSFERRED', 'RESIGNED', 'RETIRED'];
  separatorKeys = [ENTER, COMMA];

  personalFields = [
    { name: 'firstName', label: 'First Name', type: 'text' },
    { name: 'middleName', label: 'Middle Name', type: 'text' },
    { name: 'lastName', label: 'Last Name', type: 'text' },
    { name: 'dateOfBirth', label: 'Date of Birth', type: 'date' },
    { name: 'nationalId', label: 'National ID', type: 'text' },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'phoneNumber', label: 'Phone', type: 'tel' },
  ];
  addressFields = [
    { name: 'county', label: 'County' },
    { name: 'subCounty', label: 'Sub-County' },
    { name: 'town', label: 'Town' },
    { name: 'postalAddress', label: 'Postal Address' },
    { name: 'physicalAddress', label: 'Physical Address' },
  ];
  employmentFields = [
    { name: 'tscNumber', label: 'TSC Number', type: 'text' },
    { name: 'dateEmployed', label: 'Date Employed', type: 'date' },
    { name: 'designation', label: 'Designation', type: 'text' },
    { name: 'department', label: 'Department', type: 'text' },
    { name: 'qualification', label: 'Qualification', type: 'text' },
  ];

  private phonePattern = /^(?:\+254|0)[17]\d{8}$/;

  form = this.fb.group({
    firstName: ['', Validators.required],
    middleName: [''],
    lastName: ['', Validators.required],
    dateOfBirth: ['', Validators.required],
    gender: ['', Validators.required],
    nationalId: [''],
    email: ['', Validators.email],
    phoneNumber: ['', Validators.pattern(this.phonePattern)],
    address: this.fb.group({
      county: [''], subCounty: [''], town: [''], postalAddress: [''], physicalAddress: ['']
    }),
    tscNumber: [''],
    dateEmployed: ['', Validators.required],
    employmentType: ['', Validators.required],
    designation: [''],
    department: [''],
    qualification: [''],
    subjects: this.fb.nonNullable.control<string[]>([]),
    status: ['ACTIVE']
  });

  get subjects() {
    return this.form.controls.subjects;
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;

    this.teacherId = Number(id);
    this.loading = true;
    this.teacherService.getById(this.teacherId).subscribe({
      next: (t: Teacher) => {
        this.form.patchValue(t as any);  
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.error = 'Failed to load teacher.';
      }
    });
  }

  addSubject(event: MatChipInputEvent) {
    const value = (event.value || '').trim();
    if (value && !this.subjects.value.includes(value)) {
      this.subjects.setValue([...this.subjects.value, value]);
    }
    event.chipInput!.clear();
  }

  removeSubject(subject: string) {
    this.subjects.setValue(this.subjects.value.filter(s => s !== subject));
  }

  errorText(c: AbstractControl | null) {
    return c?.hasError('required') ? 'This field is required' : 'Invalid format';
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.error = '';

    const payload = this.clean(this.form.getRawValue()) as TeacherRequest;
    if (!this.isEdit) payload.status = null;   // backend defaults new teachers to ACTIVE

    const request$ = this.isEdit
      ? this.teacherService.update(this.teacherId!, payload)
      : this.teacherService.create(payload);

    request$.subscribe({
      next: () => {
        this.snack.open(this.isEdit ? 'Teacher updated' : 'Teacher created', 'OK', { duration: 3000 });
        this.router.navigate(['/teachers']);
      },
      error: (err) => {
        this.saving = false;
        this.error = err.error?.message || 'Failed to save teacher. Check the details and try again.';
      }
    });
  }

  private clean(value: any): any {
    if (Array.isArray(value)) return value.map(v => this.clean(v));
    if (value && typeof value === 'object') {
      return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, this.clean(v)]));
    }
    return value === '' ? null : value;
  }
}