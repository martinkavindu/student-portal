import { Component, inject,OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink,ActivatedRoute } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { StudentService } from '../../services/student.service';
import { CreateStudentRequest,Student  } from '../../models/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [
    ReactiveFormsModule, RouterLink, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatCheckboxModule, MatButtonModule, MatIconModule,
  ],
  templateUrl: './student-form.component.html',
  styleUrl: './student-form.component.css'
})
export class StudentFormComponent {
  private fb = inject(FormBuilder);
  private studentService = inject(StudentService);
  private router = inject(Router);
  private snack = inject(MatSnackBar);
  private route = inject(ActivatedRoute);

  saving = false;
  error = '';
    studentId: number | null = null;
  loading = false;

  get isEdit() { return this.studentId !== null; }


  genders = ['MALE', 'FEMALE'];
  relationships = ['MOTHER', 'FATHER', 'GUARDIAN', 'OTHER'];
  bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];


  personalFields = [
    { name: 'firstName', label: 'First Name', type: 'text' },
    { name: 'middleName', label: 'Middle Name', type: 'text' },
    { name: 'lastName', label: 'Last Name', type: 'text' },
    { name: 'dateOfBirth', label: 'Date of Birth', type: 'date' },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'phoneNumber', label: 'Phone', type: 'tel' },
    { name: 'nationality', label: 'Nationality', type: 'text' },
    { name: 'religion', label: 'Religion', type: 'text' },
    { name: 'upiNumber', label: 'Id Number', type: 'text' },
    { name: 'birthCertificateNumber', label: 'Birth Certificate No.', type: 'text' },
  ];
  addressFields = [
    { name: 'county', label: 'County' },
    { name: 'subCounty', label: 'Sub-County' },
    { name: 'town', label: 'Town' },
    { name: 'postalAddress', label: 'Postal Address' },
    { name: 'physicalAddress', label: 'Physical Address' },
  ];
  schoolFields = [
    { name: 'admissionDate', label: 'Admission Date', type: 'date' },
    { name: 'previousSchool', label: 'Previous School', type: 'text' },
    { name: 'course', label: 'Course', type: 'text' },
    { name: 'currentClass', label: 'Class', type: 'text' },
    { name: 'stream', label: 'Stream', type: 'text' },
  ];
  healthFields = [
    { name: 'allergies', label: 'Allergies' },
    { name: 'medicalConditions', label: 'Medical Conditions' },
    { name: 'specialNeeds', label: 'Special Needs' },
    { name: 'emergencyContactName', label: 'Emergency Contact Name' },
    { name: 'emergencyContactPhone', label: 'Emergency Contact Phone' },
  ];
  guardianFields = [
    { name: 'fullName', label: 'Full Name' },
    { name: 'phoneNumber', label: 'Phone' },
    { name: 'alternatePhoneNumber', label: 'Alternate Phone' },
    { name: 'email', label: 'Email' },
    { name: 'occupation', label: 'Occupation' },
    { name: 'nationalId', label: 'National ID' },
  ];

  private phonePattern = /^(?:\+254|0)[17]\d{8}$/;

  form = this.fb.group({
    firstName: ['', Validators.required],
    middleName: [''],
    lastName: ['', Validators.required],
    dateOfBirth: ['', Validators.required],
    gender: ['', Validators.required],
    email: ['', Validators.email],
    phoneNumber: ['', Validators.pattern(this.phonePattern)],
    nationality: ['Kenyan'],
    religion: [''],
    upiNumber: [''],
    birthCertificateNumber: [''],
    address: this.fb.group({
      county: [''], subCounty: [''], town: [''], postalAddress: [''], physicalAddress: ['']
    }),
    admissionDate: ['', Validators.required],
    previousSchool: [''],
    course: ['', Validators.required],
    currentClass: ['', Validators.required],
    stream: [''],
    boarder: [false],
    dormitory: [''],
    usesSchoolTransport: [false],
    bloodGroup: [''],
    allergies: [''],
    medicalConditions: [''],
    specialNeeds: [''],
    emergencyContactName: [''],
    emergencyContactPhone: ['', Validators.pattern(this.phonePattern)],
    guardians: this.fb.array([this.newGuardian(true)])
  });

  get guardians() {
    return this.form.controls.guardians;
  }

  private newGuardian(primary = false) {
    return this.fb.group({
      fullName: ['', Validators.required],
      relationship: ['', Validators.required],
      phoneNumber: ['', [Validators.required, Validators.pattern(this.phonePattern)]],
      alternatePhoneNumber: ['', Validators.pattern(this.phonePattern)],
      email: ['', Validators.email],
      occupation: [''],
      nationalId: [''],
      primaryContact: [primary]
    });
  }

  addGuardian() {
    this.guardians.push(this.newGuardian());
  }

  removeGuardian(i: number) {
    if (this.guardians.length === 1) return;
    const wasPrimary = this.guardians.at(i).controls.primaryContact.value;
    this.guardians.removeAt(i);
    if (wasPrimary) this.setPrimary(0);
  }


  setPrimary(index: number) {
    this.guardians.controls.forEach((g, i) =>
      g.controls.primaryContact.setValue(i === index));
  }
  ngOnInit() {
  const id = this.route.snapshot.paramMap.get('id');
  if (!id) return;

  this.studentId = Number(id);
  this.loading = true;
  this.studentService.getById(this.studentId).subscribe({
    next: (s) => { this.populate(s); this.loading = false; },
    error: () => { this.loading = false; this.error = 'Failed to load student.'; }
  });
}

private populate(s: Student) {
  this.form.patchValue(s as any);   

  // rebuild the guardians array
  this.guardians.clear();
  if (s.guardians?.length) {
    s.guardians.forEach(g => {
      const group = this.newGuardian();
      group.patchValue(g as any);
      this.guardians.push(group);
    });
  } else {
    this.guardians.push(this.newGuardian(true));
  }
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

  const payload = this.clean(this.form.getRawValue()) as CreateStudentRequest;
  if (!payload.boarder) payload.dormitory = null;

  const request$ = this.isEdit
    ? this.studentService.update(this.studentId!, payload)
    : this.studentService.create(payload);

  request$.subscribe({
    next: () => {
      this.snack.open(this.isEdit ? 'Student updated' : 'Student created', 'OK', { duration: 3000 });
      this.router.navigate(['/students']);
    },
    error: (err) => {
      this.saving = false;
      this.error = err.error?.message || 'Failed to save student. Check the details and try again.';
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