export interface Address {
  county: string;
  subCounty: string;
  town: string;
  postalAddress: string;
  physicalAddress: string;
}

export interface Guardian {
  id: number;
  fullName: string;
  relationship: string;
  phoneNumber: string;
  alternatePhoneNumber: string | null;
  email: string | null;
  occupation: string | null;
  primaryContact: boolean;
}

export interface Student {
  id: number;
  admissionNumber: string;
  fullName: string;
  dateOfBirth: string;
  gender: string;
  email: string;
  phoneNumber: string;
  address: Address;
  admissionDate: string;
  status: string;
  course: string;
  currentClass: string;
  stream: string;
  boarder: boolean;
  dormitory: string | null;
  usesSchoolTransport: boolean;
  firstName?: string;
  middleName?: string | null;
  lastName?: string;
  nationality?: string | null;
  religion?: string | null;
  upiNumber?: string | null;
  birthCertificateNumber?: string | null;
  previousSchool?: string | null;
  bloodGroup?: string | null;
  allergies?: string | null;
  medicalConditions?: string | null;
  specialNeeds?: string | null;
  emergencyContactName?: string | null;
  emergencyContactPhone?: string | null;
  guardians: Guardian[];
}

export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}
export interface CreateGuardian {
  fullName: string;
  relationship: string;
  phoneNumber: string;
  alternatePhoneNumber: string | null;
  email: string | null;
  occupation: string | null;
  nationalId: string | null;
  primaryContact: boolean;
}

export interface CreateStudentRequest {
  firstName: string;
  middleName: string | null;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  email: string | null;
  phoneNumber: string | null;
  nationality: string | null;
  religion: string | null;
  upiNumber: string | null;
  birthCertificateNumber: string | null;
  address: Address;
  admissionDate: string;
  previousSchool: string | null;
  course: string;
  currentClass: string;
  stream: string | null;
  boarder: boolean;
  dormitory: string | null;
  usesSchoolTransport: boolean;
  bloodGroup: string | null;
  allergies: string | null;
  medicalConditions: string | null;
  specialNeeds: string | null;
  emergencyContactName: string | null;
  emergencyContactPhone: string | null;
  guardians: CreateGuardian[];
}
