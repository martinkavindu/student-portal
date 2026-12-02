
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
  guardians: Guardian[];
}

export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;   
  size: number;
}