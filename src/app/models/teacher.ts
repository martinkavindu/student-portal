import { Address } from './student';

export interface Teacher {
  id: number;
  staffNumber: string;
  fullName: string;
  firstName: string;
  middleName: string | null;
  lastName: string;
  tscNumber: string | null;
  nationalId: string | null;
  dateOfBirth: string;
  gender: string;
  email: string | null;
  phoneNumber: string | null;
  address: Address | null;
  dateEmployed: string;
  employmentType: string;
  designation: string | null;
  department: string | null;
  qualification: string | null;
  subjects: string[];
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface TeacherRequest {
  firstName: string;
  middleName: string | null;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  nationalId: string | null;
  tscNumber: string | null;
  email: string | null;
  phoneNumber: string | null;
  address: Address | null;
  dateEmployed: string;
  employmentType: string;
  designation: string | null;
  department: string | null;
  qualification: string | null;
  subjects: string[];
  status: string | null;
}